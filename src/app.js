const K='today newEvent deadlines evTitle evDate evDeadline evNotes evUsers delete cancel save settings logout language timezone timeFormat editEv empty by late due me eGen eEv done open fMe fAll priority pNormal pImportant pUrgent search pin unpin reopen status sIdea sProgress pinnedH noPins delConfirm onlyOwner'.split(' ');
const L={
  de:'Heute|Neuer Termin|Aufgaben & Deadlines|Titel|Datum|Deadline (optional)|Notizen|Gilt für Accounts|Löschen|Abbrechen|Speichern|Profil|Abmelden|Sprache|Zeitzone|Zeitformat|Termin bearbeiten|Keine Aufgaben oder Deadlines.|von|überfällig|fällig|ich|Etwas ist schiefgelaufen.|Titel und Datum angeben.|Erledigt|Offen|Für mich|Alle|Priorität|Normal|Wichtig|Dringend|Titel oder Notiz suchen…|Anpinnen|Lösen|Wieder öffnen|Status|Idee|In Arbeit|Angepinnt|Pinne Termine an, um hier ihren Countdown zu sehen.|„{t}“ wirklich löschen?|Nur der Ersteller kann löschen',
  en:'Today|New event|Tasks & deadlines|Title|Date|Deadline (optional)|Notes|Applies to accounts|Delete|Cancel|Save|Profile|Sign out|Language|Time zone|Time format|Edit event|No tasks or deadlines.|by|overdue|due|me|Something went wrong.|Enter a title and a date.|Done|Open|For me|All|Priority|Normal|Important|Urgent|Search title or notes…|Pin|Unpin|Reopen|Status|Idea|In progress|Pinned|Pin events to see their countdown here.|Delete “{t}”?|Only the creator can delete',
  fr:'Aujourd’hui|Nouvel événement|Tâches & échéances|Titre|Date|Échéance (facultatif)|Notes|Concerne les comptes|Supprimer|Annuler|Enregistrer|Profil|Se déconnecter|Langue|Fuseau horaire|Format de l’heure|Modifier l’événement|Aucune tâche ni échéance.|par|en retard|échéance|moi|Une erreur s’est produite.|Saisissez un titre et une date.|Terminé|Ouvert|Pour moi|Tous|Priorité|Normale|Importante|Urgente|Rechercher titre ou note…|Épingler|Détacher|Rouvrir|Statut|Idée|En cours|Épinglés|Épinglez des événements pour voir leur compte à rebours ici.|Supprimer « {t} » ?|Seul le créateur peut supprimer',
  es:'Hoy|Nuevo evento|Tareas y plazos|Título|Fecha|Plazo (opcional)|Notas|Aplica a las cuentas|Eliminar|Cancelar|Guardar|Perfil|Cerrar sesión|Idioma|Zona horaria|Formato de hora|Editar evento|No hay tareas ni plazos.|de|vencido|vence|yo|Algo salió mal.|Introduce un título y una fecha.|Hecho|Abierto|Para mí|Todos|Prioridad|Normal|Importante|Urgente|Buscar título o nota…|Fijar|Soltar|Reabrir|Estado|Idea|En curso|Fijados|Fija eventos para ver aquí su cuenta atrás.|¿Eliminar «{t}»?|Solo el creador puede eliminar',
  it:'Oggi|Nuovo evento|Attività e scadenze|Titolo|Data|Scadenza (facoltativa)|Note|Vale per gli account|Elimina|Annulla|Salva|Profilo|Esci|Lingua|Fuso orario|Formato ora|Modifica evento|Nessuna attività o scadenza.|di|scaduto|scade|io|Qualcosa è andato storto.|Inserisci titolo e data.|Fatto|Aperto|Per me|Tutti|Priorità|Normale|Importante|Urgente|Cerca titolo o nota…|Fissa|Rimuovi|Riapri|Stato|Idea|In corso|Fissati|Fissa gli eventi per vedere qui il conto alla rovescia.|Eliminare «{t}»?|Solo il creatore può eliminare',
  pt:'Hoje|Novo evento|Tarefas e prazos|Título|Data|Prazo (opcional)|Notas|Vale para as contas|Excluir|Cancelar|Salvar|Perfil|Sair|Idioma|Fuso horário|Formato de hora|Editar evento|Sem tarefas ou prazos.|por|atrasado|vence|eu|Algo deu errado.|Informe título e data.|Concluído|Aberto|Para mim|Todos|Prioridade|Normal|Importante|Urgente|Buscar título ou nota…|Fixar|Soltar|Reabrir|Estado|Ideia|Em curso|Fixados|Fixe eventos para ver aqui a contagem decrescente.|Excluir “{t}”?|Só o criador pode excluir',
  nl:'Vandaag|Nieuwe afspraak|Taken & deadlines|Titel|Datum|Deadline (optioneel)|Notities|Geldt voor accounts|Verwijderen|Annuleren|Opslaan|Profiel|Uitloggen|Taal|Tijdzone|Tijdnotatie|Afspraak bewerken|Geen taken of deadlines.|door|verlopen|deadline|ik|Er ging iets mis.|Voer titel en datum in.|Klaar|Open|Voor mij|Alle|Prioriteit|Normaal|Belangrijk|Urgent|Zoek titel of notitie…|Vastpinnen|Losmaken|Heropenen|Status|Idee|In uitvoering|Vastgepind|Pin afspraken om hier de aftelling te zien.|“{t}” verwijderen?|Alleen de maker kan verwijderen',
  pl:'Dziś|Nowe wydarzenie|Zadania i terminy|Tytuł|Data|Termin (opcjonalnie)|Notatki|Dotyczy kont|Usuń|Anuluj|Zapisz|Profil|Wyloguj|Język|Strefa czasowa|Format czasu|Edytuj wydarzenie|Brak zadań i terminów.|od|po terminie|termin|ja|Coś poszło nie tak.|Podaj tytuł i datę.|Gotowe|Otwarte|Dla mnie|Wszystkie|Priorytet|Normalny|Ważny|Pilny|Szukaj tytułu lub notatki…|Przypnij|Odepnij|Otwórz ponownie|Status|Pomysł|W toku|Przypięte|Przypnij wydarzenia, aby zobaczyć tu odliczanie.|Usunąć „{t}”?|Tylko twórca może usunąć',
  tr:'Bugün|Yeni etkinlik|Görevler ve tarihler|Başlık|Tarih|Son tarih (isteğe bağlı)|Notlar|Geçerli hesaplar|Sil|İptal|Kaydet|Profil|Çıkış yap|Dil|Saat dilimi|Saat biçimi|Etkinliği düzenle|Görev veya son tarih yok.|ekleyen|gecikmiş|son tarih|ben|Bir şeyler ters gitti.|Başlık ve tarih girin.|Tamamlandı|Açık|Bana ait|Tümü|Öncelik|Normal|Önemli|Acil|Başlık veya not ara…|Sabitle|Sabitlemeyi kaldır|Yeniden aç|Durum|Fikir|Devam ediyor|Sabitlenenler|Geri sayımı burada görmek için etkinlikleri sabitle.|“{t}” silinsin mi?|Yalnızca oluşturan silebilir',
  ru:'Сегодня|Новое событие|Задачи и дедлайны|Название|Дата|Дедлайн (необязательно)|Заметки|Для аккаунтов|Удалить|Отмена|Сохранить|Профиль|Выйти|Язык|Часовой пояс|Формат времени|Изменить событие|Задач и дедлайнов нет.|от|просрочено|срок|я|Что-то пошло не так.|Укажите название и дату.|Готово|Открыто|Мои|Все|Приоритет|Обычный|Важный|Срочный|Поиск по названию или заметке…|Закрепить|Открепить|Открыть снова|Статус|Идея|В работе|Закреплённые|Закрепляйте события, чтобы видеть здесь обратный отсчёт.|Удалить «{t}»?|Удалить может только автор'
};

(function () {
  const $ = (id) => document.getElementById(id);
  let me, events = [], users = [], cur = new Date(), editing = null, viewing = null;
  const loadPins = () => {
    try { const x = JSON.parse(localStorage.getItem('sc_pinned_items') || 'null'); if (Array.isArray(x)) return x.map(String); } catch {}
    const old = localStorage.getItem('sc_pinned_item'); return old ? [old] : [];
  };
  let pinnedIds = loadPins(), pinSig = '';
  const savePins = () => { localStorage.setItem('sc_pinned_items', JSON.stringify(pinnedIds)); localStorage.removeItem('sc_pinned_item'); };
  const pinned = (id) => pinnedIds.includes(String(id));
  let filter = localStorage.getItem('sc_filter') || 'all', query = '';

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
    if (me) $('eTz').textContent = '(' + me.timezone + ')';
    $('qSearch').placeholder = t('search');
    ['eStatus', 'vStatusSel'].forEach((id) => [...$(id).options].forEach((o) => (o.textContent = statusLabel(o.value))));
    [...$('ePrio').options].forEach((o) => (o.textContent = t({ normal: 'pNormal', important: 'pImportant', urgent: 'pUrgent' }[o.value])));
  };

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

  function togglePin(id) {
    id = String(id);
    pinnedIds = pinned(id) ? pinnedIds.filter((x) => x !== id) : [...pinnedIds, id];
    savePins();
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

  const PR = ['normal', 'important', 'urgent'];
  const prio = (e) => (PR.includes(e.priority) ? e.priority : 'normal');
  const statusOf = (e) => (['idea', 'progress', 'open'].includes(e.status) ? e.status : 'open');
  const statusLabel = (s) => t({ idea: 'sIdea', progress: 'sProgress', open: 'open' }[s]);
  const prioLabel = (p) => t({ normal: 'pNormal', important: 'pImportant', urgent: 'pUrgent' }[p]);
  const doneIds = (e) => e.done || [];
  const isDoneByMe = (e) => doneIds(e).includes(me.id);
  const involved = (e) => (e.users && e.users.length ? e.users : [e.created_by]);
  const progress = (e) => [involved(e).filter((id) => doneIds(e).includes(id)).length, involved(e).length];
  const forMe = (e) => (e.users && e.users.length ? e.users.includes(me.id) : e.created_by === me.id);
  const nameOf = (id) => (users.find((u) => u.id === id) || {}).username;

  async function toggleDone(e, val) {
    try {
      const s = await api('PUT', '/api/events/' + e.id + '/done', { done: val });
      events = events.map((x) => (x.id === s.id ? s : x));
      if (viewing && viewing.id === s.id) { viewing = s; if ($('dView').open) fillView(s); }
      render();
    } catch { render(); }
  }

  // Alle angepinnten Termine mit Live-Countdown (rechts)
  function updatePinnedTimer() {
    const box = $('pinnedList');
    if (!box || !me) return;
    const now = Date.now();
    const list = pinnedIds.map((id) => events.find((x) => String(x.id) === id)).filter(Boolean).sort((x, y) => getTargetMs(x) - getTargetMs(y));
    const sig = lang() + '|' + list.map((e) => `${e.id}:${e.title}:${getTargetMs(e)}:${prio(e)}:${isDoneByMe(e)}`).join('|');
    if (sig !== pinSig) {
      pinSig = sig;
      box.innerHTML = '';
      if (!list.length) {
        const p = document.createElement('p'); p.className = 'pin-empty'; p.textContent = t('noPins'); box.append(p);
      }
      list.forEach((e) => {
        const row = document.createElement('div');
        row.className = 'pin-row' + (prio(e) !== 'normal' ? ' p-' + prio(e) : '') + (isDoneByMe(e) ? ' is-done' : '');
        row.innerHTML = '<div class="pin-meta"><b></b><small></small></div><span class="pin-clock"></span><button type="button" class="unpin">×</button>';
        row.querySelector('b').textContent = e.title;
        row.querySelector('small').textContent = formatEndedAt(e);
        const clock = row.querySelector('.pin-clock'); clock.dataset.ts = getTargetMs(e);
        const x = row.querySelector('.unpin'); x.title = t('unpin'); x.setAttribute('aria-label', t('unpin'));
        x.onclick = (ev) => { ev.stopPropagation(); togglePin(e.id); };
        row.onclick = () => openView(e);
        box.append(row);
      });
    }
    box.querySelectorAll('.pin-clock').forEach((c) => {
      const ms = +c.dataset.ts - now;
      c.textContent = formatCountdown(ms);
      c.classList.toggle('over', ms <= 0);
    });
  }

  setInterval(updatePinnedTimer, 1000);

  function syncViewButtons(ev) {
    const isPinned = pinned(ev.id);
    const pinBtn = $('vPin');
    pinBtn.classList.toggle('active', isPinned);
    pinBtn.textContent = isPinned ? t('unpin') : t('pin');
    const dn = isDoneByMe(ev);
    $('vDone').textContent = dn ? t('reopen') : t('done');
    $('vDone').classList.toggle('primary', !dn);

    const own = ev.created_by === me.id;
    const delBtn = $('vDel');
    if (delBtn) {
      delBtn.classList.toggle('hidden', !own);
      delBtn.textContent = t('delete');
    }
    const editBtn = $('vEdit');
    editBtn.classList.toggle('hidden', !own);
    editBtn.textContent = t('editEv');
  }

  function fillView(ev) {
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

    const p = prio(ev);
    $('vPrio').textContent = prioLabel(p);
    $('vStatusSel').value = statusOf(ev);
    const [dn, tot] = progress(ev);
    const who = involved(ev).filter((id) => doneIds(ev).includes(id)).map(nameOf).filter(Boolean).join(', ');
    $('vStatus').textContent = `${dn}/${tot}` + (who ? ' · ' + who : '');

    syncViewButtons(ev);
  }
  $('vStatusSel').onchange = async () => {
    if (!viewing) return;
    try {
      const s = await api('PUT', '/api/events/' + viewing.id + '/status', { status: $('vStatusSel').value });
      events = events.map((x) => (x.id === s.id ? s : x)); fillView(s); render();
    } catch { fillView(viewing); }
  };
  function openView(ev) { fillView(ev); $('dView').showModal(); }
  $('vDone').onclick = () => { if (viewing) toggleDone(viewing, !isDoneByMe(viewing)); };
  if ($('vDel')) $('vDel').onclick = async () => { if (viewing) await removeEvent(viewing); };

  $('vPin').onclick = () => {
    if (!viewing) return;
    togglePin(viewing.id);
  };
  $('vEdit').onclick = () => {
    if (!viewing) return;
    const target = viewing;
    $('dView').close();
    openEv(target);
  };
  $('vClose').onclick = () => $('dView').close();

  function render() {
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
        const b = document.createElement('button'); b.className = 'chip' + (e.deadline ? ' dl' : '') + (prio(e) !== 'normal' ? ' p-' + prio(e) : '') + (isDoneByMe(e) ? ' is-done' : ''); b.textContent = e.title; b.title = e.title;
        b.onclick = (ev) => { ev.stopPropagation(); openEv(e); }; c.append(b);
      });
      c.onclick = () => openEv(null, k); g.append(c);
    }

    const now = Date.now(), q = query.trim().toLowerCase();
    document.querySelectorAll('#fSeg button').forEach((b) => b.classList.toggle('on', b.dataset.f === filter));
    let list = events.filter(isAssignedToMe);
    if (filter === 'me') list = list.filter(forMe);
    if (filter === 'open') list = list.filter((e) => !isDoneByMe(e));
    if (q) list = list.filter((e) => (e.title + ' ' + (e.notes || '')).toLowerCase().includes(q));
    else if (filter !== 'open') list = list.filter((e) => getTargetMs(e) > now - 7 * 864e5);
    const rank = (e) => (pinned(e.id) ? 0 : isDoneByMe(e) ? 2 : 1);
    list.sort((x, y) => rank(x) - rank(y) || getTargetMs(x) - getTargetMs(y));

    $('dl').innerHTML = list.length ? '' : `<p style="color:var(--muted)">${t('empty')}</p>`;
    list.forEach((e) => {
      const isPinned = pinned(e.id), dn = isDoneByMe(e), p = prio(e);
      const late = !!e.deadline && !dn && new Date(e.deadline) < now;
      const d = document.createElement('div');
      d.className = 'item' + (isPinned ? ' pinned' : '') + (dn ? ' is-done' : '') + (p !== 'normal' ? ' p-' + p : '');
      const names = (e.users || []).map(nameOf).filter(Boolean).join(', ');
      const timeLabel = e.deadline ? `${late ? t('late') : t('due')}: ${fmtDl(e.deadline)}` : e.event_date;
      const notePreview = e.notes && e.notes.trim() ? `<div class="sheet-notes"></div>` : '';

      d.innerHTML = `<div class="item-head"><div class="item-title"><input type="checkbox" class="done-cb"><b></b></div><div class="item-tags"></div></div><small class="${late ? 'late' : ''}"></small>${notePreview}<br><small></small>`;
      const cb = d.querySelector('.done-cb');
      cb.checked = dn; cb.title = t('done'); cb.setAttribute('aria-label', t('done'));
      cb.onclick = (ev) => ev.stopPropagation();
      cb.onchange = () => toggleDone(e, cb.checked);
      d.querySelector('b').textContent = e.title;

      const tags = d.querySelector('.item-tags');
      if (p !== 'normal') { const x = document.createElement('span'); x.className = 'badge p-' + p; x.textContent = prioLabel(p); tags.append(x); }
      const [n, tot] = progress(e);
      const st = document.createElement('span');
      st.className = 'badge ' + (dn ? 'done' : statusOf(e));
      st.textContent = (dn ? t('done') : statusLabel(statusOf(e))) + (tot > 1 ? ` ${n}/${tot}` : '');
      tags.append(st);
      const pb = document.createElement('button');
      pb.type = 'button'; pb.className = 'pin-mini' + (isPinned ? ' active' : ''); pb.textContent = isPinned ? t('unpin') : t('pin');
      pb.title = pb.textContent; pb.setAttribute('aria-label', pb.textContent); pb.setAttribute('aria-pressed', isPinned);
      pb.onclick = (ev) => { ev.stopPropagation(); togglePin(e.id); };
      tags.append(pb);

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

  document.querySelectorAll('#fSeg button').forEach((b) => (b.onclick = () => { filter = b.dataset.f; localStorage.setItem('sc_filter', filter); render(); }));
  $('qSearch').oninput = (e) => { query = e.target.value; render(); };

  function openEv(e, date) {
    editing = e; const own = !e || e.created_by === me.id;
    $('evH').textContent = e ? t('editEv') : t('newEvent'); $('eErr').textContent = '';
    $('eTitle').value = e ? e.title : ''; $('eDate').value = e ? e.event_date : date; $('eNotes').value = e ? e.notes || '' : '';
    $('eDl').value = e && e.deadline ? toInput(e.deadline, me.timezone) : '';
    $('ePrio').value = e ? prio(e) : 'normal';
    $('eStatus').value = e ? statusOf(e) : 'idea';
    $('eUsers').innerHTML = '';
    users.forEach((u) => {
      const l = document.createElement('label'), c = document.createElement('input'); c.type = 'checkbox'; c.value = u.id; c.checked = e ? e.users.includes(u.id) : false;
      l.append(c, document.createTextNode(u.username + (u.id === me.id ? ' (' + t('me') + ')' : ''))); $('eUsers').append(l);
    });
    document.querySelectorAll('#dEv input,#dEv textarea,#dEv select').forEach((i) => (i.disabled = !own));
    $('eSave').classList.toggle('hidden', !own); $('eDel').classList.toggle('hidden', !(e && own));
    $('dEv').showModal();
  }
  $('eCancel').onclick = () => $('dEv').close();
  $('eSave').onclick = async () => {
    const title = $('eTitle').value.trim(), event_date = $('eDate').value;
    if (!title || !event_date) { $('eErr').textContent = t('eEv'); return; }
    const body = { title, event_date, notes: $('eNotes').value, priority: $('ePrio').value, status: $('eStatus').value, deadline: $('eDl').value ? toUtc($('eDl').value, me.timezone) : null, users: [...document.querySelectorAll('#eUsers input:checked')].map((c) => +c.value) };
    try {
      const s = editing ? await api('PUT', '/api/events/' + editing.id, body) : await api('POST', '/api/events', body);
      events = events.filter((x) => x.id !== s.id).concat(s); $('dEv').close(); render();
    } catch { $('eErr').textContent = t('eGen'); }
  };

  // ---- Custom-Bestätigungsdialog statt window.confirm
  function confirmDelete(msg) {
    return new Promise((resolve) => {
      const dlg = $('dConfirm');
      $('cTitle').textContent = t('delete');
      $('cMsg').textContent = msg;
      $('cNo').textContent = t('cancel');
      $('cYes').textContent = t('delete');
      const done = (ok) => {
        dlg.removeEventListener('close', onClose);
        if (dlg.open) dlg.close();
        resolve(ok);
      };
      const onClose = () => done(false);
      $('cYes').onclick = () => done(true);
      $('cNo').onclick = () => done(false);
      dlg.addEventListener('close', onClose);
      dlg.showModal();
    });
  }

  async function removeEvent(e) {
    if (!e || !(await confirmDelete(t('delConfirm').replace('{t}', e.title)))) return false;
    try {
      await api('DELETE', '/api/events/' + e.id);
      pinnedIds = pinnedIds.filter((x) => x !== String(e.id)); savePins();
      events = events.filter((x) => x.id !== e.id);
      if (viewing && viewing.id === e.id && $('dView').open) $('dView').close();
      render();
      return true;
    } catch { render(); return false; }
  }
  $('eDel').onclick = async () => { if (await removeEvent(editing)) $('dEv').close(); };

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

  // ---- Live-Updates: Server meldet Änderungen per Stream; zusätzlich Abgleich alle 30 s und beim Zurückkehren in den Tab
  let refreshing = false;
  async function refresh() {
    if (refreshing || !me) return;
    refreshing = true;
    try {
      const [u, e] = await Promise.all([api('GET', '/api/users'), api('GET', '/api/events')]);
      users = u; events = e;
      const keep = pinnedIds.filter((id) => events.some((x) => String(x.id) === id));
      if (keep.length !== pinnedIds.length) { pinnedIds = keep; savePins(); }
      if (viewing) {
        const v = events.find((x) => x.id === viewing.id);
        if ($('dView').open) { if (v) fillView(v); else $('dView').close(); } else if (v) viewing = v;
      }
      render();
    } catch (err) { if (err.message === 'auth') location.reload(); }
    finally { refreshing = false; }
  }
  function startLive() {
    if (window.EventSource) { const es = new EventSource('/api/stream'); es.onmessage = () => refresh(); }
    setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  }

  window.SyncCal = {
    start: async (u) => {
      me = u; i18n(); $('who').textContent = me.username;
      [users, events] = await Promise.all([api('GET', '/api/users'), api('GET', '/api/events')]);
      render();
      startLive();
    },
  };
})();