const K='today newEvent deadlines evTitle evDate evDeadline evNotes evUsers delete cancel save settings logout language timezone timeFormat editEv empty by late due me eGen eEv'.split(' ');
const L={
  de:'Heute|Neuer Termin|Aufgaben & Deadlines|Titel|Datum|Deadline (optional)|Notizen|Gilt für Accounts|Löschen|Abbrechen|Speichern|Profil|Abmelden|Sprache|Zeitzone|Zeitformat|Termin bearbeiten|Keine Aufgaben oder Deadlines.|von|überfällig|fällig|ich|Etwas ist schiefgelaufen.|Titel und Datum angeben.',
  en:'Today|New event|Tasks & deadlines|Title|Date|Deadline (optional)|Notes|Applies to accounts|Delete|Cancel|Save|Profile|Sign out|Language|Time zone|Time format|Edit event|No tasks or deadlines.|by|overdue|due|me|Something went wrong.|Enter a title and a date.',
  fr:'Aujourd’hui|Nouvel événement|Tâches & échéances|Titre|Date|Échéance (facultatif)|Notes|Concerne les comptes|Supprimer|Annuler|Enregistrer|Profil|Se déconnecter|Langue|Fuseau horaire|Format de l’heure|Modifier l’événement|Aucune tâche ni échéance.|par|en retard|échéance|moi|Une erreur s’est produite.|Saisissez un titre et une date.',
  es:'Hoy|Nuevo evento|Tareas y plazos|Título|Fecha|Plazo (opcional)|Notas|Aplica a las cuentas|Eliminar|Cancelar|Guardar|Perfil|Cerrar sesión|Idioma|Zona horaria|Formato de hora|Editar evento|No hay tareas ni plazos.|de|vencido|vence|yo|Algo salió mal.|Introduce un título y una fecha.',
  it:'Oggi|Nuovo evento|Attività e scadenze|Titolo|Data|Scadenza (facoltativa)|Note|Vale per gli account|Elimina|Annulla|Salva|Profilo|Esci|Lingua|Fuso orario|Formato ora|Modifica evento|Nessuna attività o scadenza.|di|scaduto|scade|io|Qualcosa è andato storto.|Inserisci titolo e data.',
  pt:'Hoje|Novo evento|Tarefas e prazos|Título|Data|Prazo (opcional)|Notas|Vale para as contas|Excluir|Cancelar|Salvar|Perfil|Sair|Idioma|Fuso horário|Formato de hora|Editar evento|Sem tarefas ou prazos.|por|atrasado|vence|eu|Algo deu errado.|Informe título e data.',
  nl:'Vandaag|Nieuwe afspraak|Taken & deadlines|Titel|Datum|Deadline (optioneel)|Notities|Geldt voor accounts|Verwijderen|Annuleren|Opslaan|Profiel|Uitloggen|Taal|Tijdzone|Tijdnotatie|Afspraak bewerken|Geen taken of deadlines.|door|verlopen|deadline|ik|Er ging iets mis.|Voer titel en datum in.',
  pl:'Dziś|Nowe wydarzenie|Zadania i terminy|Tytuł|Data|Termin (opcjonalnie)|Notatki|Dotyczy kont|Usuń|Anuluj|Zapisz|Profil|Wyloguj|Język|Strefa czasowa|Format czasu|Edytuj wydarzenie|Brak zadań i terminów.|od|po terminie|termin|ja|Coś poszło nie tak.|Podaj tytuł i datę.',
  tr:'Bugün|Yeni etkinlik|Görevler ve tarihler|Başlık|Tarih|Son tarih (isteğe bağlı)|Notlar|Geçerli hesaplar|Sil|İptal|Kaydet|Profil|Çıkış yap|Dil|Saat dilimi|Saat biçimi|Etkinliği düzenle|Görev veya son tarih yok.|ekleyen|gecikmiş|son tarih|ben|Bir şeyler ters gitti.|Başlık ve tarih girin.',
  ru:'Сегодня|Новое событие|Задачи и дедлайны|Название|Дата|Дедлайн (необязательно)|Заметки|Для аккаунтов|Удалить|Отмена|Сохранить|Профиль|Выйти|Язык|Часовой пояс|Формат времени|Изменить событие|Задач и дедлайнов нет.|от|просрочено|срок|я|Что-то пошло не так.|Укажите название и дату.'
};

(function () {
  const $ = (id) => document.getElementById(id);
  let me, events = [], users = [], cur = new Date(), editing = null, viewing = null;
  let pinnedId = localStorage.getItem('sc_pinned_item') || null;
  let lastEndedSig = '';

  const lang = () => (me && L[me.language] ? me.language : 'en');
  const t = (k) => L[lang()].split('|')[K.indexOf(k)];
  const api = async (m, u, b) => {
    const r = await fetch(u, { method: m, headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'server');
    return j;
  };
  const i18n = () => {
    document.documentElement.lang = lang();
    document.querySelectorAll('[data-i]').forEach((e) => (e.textContent = t(e.dataset.i)));
    $('vDateLbl').textContent = t('evDate');
    $('vClose').textContent = t('cancel');
    $('endedHeading').textContent = lang() === 'de' ? 'Abgelaufen / Geendet' : 'Ended';
    if (me) $('eTz').textContent = '(' + me.timezone + ')';
  };

  // ---- Zeitzonen
  const offset = (ts, tz) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(ts).map((x) => [x.type, +x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ts / 1000) * 1000;
  };
  function toUtc(s, tz) {
    const [d, h] = s.split('T'), [y, m, dd] = d.split('-').map(Number), [H, M] = h.split(':').map(Number);
    const w = Date.UTC(y, m - 1, dd, H, M); let u = w - offset(w, tz); u = w - offset(u, tz);
    return new Date(u).toISOString();
  }
  function toInput(iso, tz) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
  }
  const fmtDl = (iso) => new Intl.DateTimeFormat(lang(), { timeZone: me.timezone, year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short', hour12: me.time_format === '12' }).format(new Date(iso));
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  // ---- Gepinnter roter Timer rechts oben (bleibt bei 0 stehen)
  function setPinned(id) {
    pinnedId = id ? String(id) : null;
    if (pinnedId) localStorage.setItem('sc_pinned_item', pinnedId);
    else localStorage.removeItem('sc_pinned_item');
    updatePinnedTimer();
    render();
    if (viewing && $('dView').open) syncViewButtons(viewing);
  }

  function getTargetMs(ev) {
    if (ev.deadline) return new Date(ev.deadline).getTime();
    const [y, m, d] = ev.event_date.split('-').map(Number);
    return new Date(y, m - 1, d, 23, 59, 59).getTime();
  }

  function formatEndedAt(ev) {
    if (!me) return ev.event_date;
    if (ev.deadline) return fmtDl(ev.deadline);
    const [y, m, d] = ev.event_date.split('-').map(Number);
    return new Intl.DateTimeFormat(lang(), { timeZone: me.timezone, year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(y, m - 1, d));
  }

  function formatCountdown(ms) {
    if (ms <= 0) return '00:00:00';
    const totalSec = Math.floor(ms / 1000);
    const days = Math.floor(totalSec / 86400);
    const hrs = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const hms = [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
    return days > 0 ? `${days}d ${hms}` : hms;
  }

  function isAssignedToMe(ev) {
    if (!ev.users || !ev.users.length) return true;
    return ev.created_by === me.id || ev.users.includes(me.id);
  }

  function renderEndedNotice(now) {
    const box = $('endedNotice');
    const listEl = $('endedList');
    if (!box || !listEl || !me) return;

    const ended = events
      .filter((e) => isAssignedToMe(e) && getTargetMs(e) <= now)
      .sort((a, b) => getTargetMs(b) - getTargetMs(a))
      .slice(0, 8);

    const sig = ended.map((e) => `${e.id}:${getTargetMs(e)}`).join('|');
    if (sig === lastEndedSig) return;
    lastEndedSig = sig;

    if (!ended.length) {
      box.classList.add('hidden');
      listEl.innerHTML = '';
      return;
    }

    box.classList.remove('hidden');
    listEl.innerHTML = '';
    const prefix = lang() === 'de' ? 'Geendet am' : 'Ended at';

    ended.forEach((e) => {
      const row = document.createElement('div');
      row.className = 'ended-row';
      row.innerHTML = `<b></b><small></small>`;
      row.querySelector('b').textContent = e.title;
      row.querySelector('small').textContent = `${prefix}: ${formatEndedAt(e)}`;
      row.onclick = () => openView(e);
      listEl.append(row);
    });
  }

  function updatePinnedTimer() {
    const now = Date.now();
    renderEndedNotice(now);

    const box = $('pinnedTimer');
    if (!box) return;
    const ev = pinnedId ? events.find((x) => String(x.id) === pinnedId) : null;
    if (!ev) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    $('pinnedTitle').textContent = ev.title;
    $('pinnedClock').textContent = formatCountdown(getTargetMs(ev) - now);
  }

  $('unpinDl').onclick = (ev) => {
    ev.stopPropagation();
    setPinned(null);
  };

  setInterval(updatePinnedTimer, 1000);

  // ---- Detail- / Sheet-Menü beim Klick auf Eintrag rechts
  function syncViewButtons(ev) {
    const isPinned = String(ev.id) === pinnedId;
    const pinBtn = $('vPin');
    pinBtn.classList.toggle('active', isPinned);
    pinBtn.textContent = isPinned ? '📌 Unpin' : '📌 Pin';

    const editBtn = $('vEdit');
    const own = ev.created_by === me.id;
    editBtn.classList.toggle('hidden', !own);
    editBtn.textContent = t('editEv');
  }

  function openView(ev) {
    viewing = ev;
    $('vTitle').textContent = ev.title;
    $('vDateVal').textContent = ev.event_date;

    if (ev.deadline) {
      $('vDlRow').classList.remove('hidden');
      $('vDlVal').textContent = fmtDl(ev.deadline);
    } else {
      $('vDlRow').classList.add('hidden');
      $('vDlVal').textContent = '';
    }

    const names = (ev.users || []).map((id) => (users.find((u) => u.id === id) || {}).username).filter(Boolean);
    $('vUsersVal').textContent = names.length ? names.join(', ') : '—';
    $('vNotesVal').textContent = ev.notes && ev.notes.trim() ? ev.notes : '—';

    syncViewButtons(ev);
    $('dView').showModal();
  }

  $('vPin').onclick = () => {
    if (!viewing) return;
    setPinned(String(viewing.id) === pinnedId ? null : viewing.id);
  };
  $('vEdit').onclick = () => {
    if (!viewing) return;
    const target = viewing;
    $('dView').close();
    openEv(target);
  };
  $('vClose').onclick = () => $('dView').close();

  // ---- Kalender & Sheet rechts
  function render() {
    lastEndedSig = '';
    const y = cur.getFullYear(), m = cur.getMonth(), g = $('grid');
    $('mTitle').textContent = new Intl.DateTimeFormat(lang(), { month: 'long', year: 'numeric' }).format(cur);
    const lead = (new Date(y, m, 1).getDay() + 6) % 7; g.innerHTML = '';
    for (let i = 0; i < 7; i++) { const d = document.createElement('div'); d.className = 'dow'; d.textContent = new Intl.DateTimeFormat(lang(), { weekday: 'short' }).format(new Date(2024, 0, 1 + i)); g.append(d); }
    const today = ymd(new Date());
    for (let i = 0; i < 42; i++) {
      const d = new Date(y, m, 1 - lead + i), k = ymd(d), c = document.createElement('div');
      c.className = 'day' + (d.getMonth() !== m ? ' off' : '') + (k === today ? ' today' : '');
      c.innerHTML = `<span class="n">${d.getDate()}</span>`;
      events.filter((e) => e.event_date === k).forEach((e) => {
        const b = document.createElement('button'); b.className = 'chip' + (e.deadline ? ' dl' : ''); b.textContent = e.title; b.title = e.title;
        b.onclick = (ev) => { ev.stopPropagation(); openEv(e); }; c.append(b);
      });
      c.onclick = () => openEv(null, k); g.append(c);
    }

    const now = Date.now();
    const list = events
      .filter((e) => isAssignedToMe(e) && getTargetMs(e) > now - 7 * 864e5)
      .sort((a, b) => {
        const aPin = String(a.id) === pinnedId ? 1 : 0;
        const bPin = String(b.id) === pinnedId ? 1 : 0;
        if (aPin !== bPin) return bPin - aPin;
        return getTargetMs(a) - getTargetMs(b);
      });

    $('dl').innerHTML = list.length ? '' : `<p style="color:var(--mute)">${t('empty')}</p>`;
    list.forEach((e) => {
      const isPinned = String(e.id) === pinnedId;
      const d = document.createElement('div');
      const late = !!e.deadline && new Date(e.deadline) < now;
      d.className = 'item' + (isPinned ? ' pinned' : '');
      const names = (e.users || []).map((id) => (users.find((u) => u.id === id) || {}).username).filter(Boolean).join(', ');
      const timeLabel = e.deadline ? `${late ? t('late') : t('due')}: ${fmtDl(e.deadline)}` : e.event_date;
      const notePreview = e.notes && e.notes.trim() ? `<div class="sheet-notes"></div>` : '';

      d.innerHTML = `<div class="item-head"><b></b>${isPinned ? '<span class="pin-tag">PINNED</span>' : ''}</div><small class="${late ? 'late' : ''}"></small>${notePreview}<br><small></small>`;
      d.querySelector('b').textContent = e.title;
      d.querySelector('small').textContent = timeLabel;
      if (notePreview) d.querySelector('.sheet-notes').textContent = e.notes.trim();
      const allSmalls = d.querySelectorAll('small');
      allSmalls[allSmalls.length - 1].textContent = `${t('by')} ${e.creator}${names ? ' → ' + names : ''}`;
      d.onclick = () => openView(e);
      $('dl').append(d);
    });

    updatePinnedTimer();
  }
  $('prev').onclick = () => { cur = new Date(cur.getFullYear(), cur.getMonth() - 1, 1); render(); };
  $('next').onclick = () => { cur = new Date(cur.getFullYear(), cur.getMonth() + 1, 1); render(); };
  $('bToday').onclick = () => { cur = new Date(); render(); };
  $('bNew').onclick = () => openEv(null, ymd(new Date()));

  // ---- Termin-Dialog
  function openEv(e, date) {
    editing = e; const own = !e || e.created_by === me.id;
    $('evH').textContent = e ? t('editEv') : t('newEvent'); $('eErr').textContent = '';
    $('eTitle').value = e ? e.title : ''; $('eDate').value = e ? e.event_date : date; $('eNotes').value = e ? e.notes || '' : '';
    $('eDl').value = e && e.deadline ? toInput(e.deadline, me.timezone) : '';
    $('eUsers').innerHTML = '';
    users.forEach((u) => {
      const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = u.id; c.checked = e ? e.users.includes(u.id) : false;
      l.append(c, document.createTextNode(u.username + (u.id === me.id ? ' (' + t('me') + ')' : ''))); $('eUsers').append(l);
    });
    document.querySelectorAll('#dEv input,#dEv textarea').forEach((i) => (i.disabled = !own));
    $('eSave').classList.toggle('hidden', !own); $('eDel').classList.toggle('hidden', !(e && own));
    $('dEv').showModal();
  }
  $('eCancel').onclick = () => $('dEv').close();
  $('eSave').onclick = async () => {
    const title = $('eTitle').value.trim(), event_date = $('eDate').value;
    if (!title || !event_date) { $('eErr').textContent = t('eEv'); return; }
    const body = { title, event_date, notes: $('eNotes').value, deadline: $('eDl').value ? toUtc($('eDl').value, me.timezone) : null, users: [...document.querySelectorAll('#eUsers input:checked')].map((c) => +c.value) };
    try {
      const s = editing ? await api('PUT', '/api/events/' + editing.id, body) : await api('POST', '/api/events', body);
      events = events.filter((x) => x.id !== s.id).concat(s); $('dEv').close(); render();
    } catch { $('eErr').textContent = t('eGen'); }
  };
  $('eDel').onclick = async () => {
    if (String(editing.id) === pinnedId) setPinned(null);
    await api('DELETE', '/api/events/' + editing.id);
    events = events.filter((x) => x.id !== editing.id);
    $('dEv').close();
    render();
  };

  // ---- Profil
  $('sLang').innerHTML = Object.keys(L).map((c) => `<option value="${c}">${new Intl.DisplayNames([c], { type: 'language' }).of(c)}</option>`).join('');
  const zones = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : ['UTC'];
  $('bSet').onclick = () => {
    const z = zones.includes(me.timezone) ? zones : [me.timezone, ...zones];
    $('sTz').innerHTML = z.map((x) => `<option>${x}</option>`).join('');
    $('sLang').value = lang(); $('sTz').value = me.timezone; $('sFmt').value = me.time_format; $('dSet').showModal();
  };
  $('sCancel').onclick = () => $('dSet').close();
  $('sSave').onclick = async () => {
    me = await api('PUT', '/api/me', { language: $('sLang').value, timezone: $('sTz').value, time_format: $('sFmt').value });
    localStorage.setItem('sc_lang', me.language); $('dSet').close(); i18n(); render();
  };
  $('bOut').onclick = async () => { await api('POST', '/api/logout'); location.reload(); };

  window.SyncCal = {
    start: async (u) => {
      me = u; i18n(); $('who').textContent = me.username;
      [users, events] = await Promise.all([api('GET', '/api/users'), api('GET', '/api/events')]);
      render();
    },
  };
})();