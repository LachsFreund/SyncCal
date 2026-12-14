const TEXT_KEYS = 'today newEvent deadlines evTitle evDate evDeadline evNotes evUsers delete cancel save settings logout language timezone timeFormat editEv empty by late due me eGen eEv done open fMe fAll priority pNormal pImportant pUrgent search pin unpin reopen status sIdea sProgress pinnedH noPins delConfirm onlyOwner'.split(' ');

const TRANSLATION = {
  de: 'Heute|Neuer Termin|Aufgaben & Deadlines|Titel|Datum|Deadline (optional)|Notizen|Gilt für Accounts|Löschen|Abbrechen|Speichern|Profil|Abmelden|Sprache|Zeitzone|Zeitformat|Termin bearbeiten|Keine Aufgaben oder Deadlines.|von|überfällig|fällig|ich|Etwas ist schiefgelaufen.|Titel und Datum angeben.|Erledigt|Offen|Für mich|Alle|Priorität|Normal|Wichtig|Dringend|Titel oder Notiz suchen…|Anpinnen|Lösen|Wieder öffnen|Status|Idee|In Arbeit|Angepinnt|Pinne Termine mit 📌, um hier ihren Countdown zu sehen.|„{t}“ wirklich löschen?|Nur der Ersteller kann löschen',
  en: 'Today|New event|Tasks & deadlines|Title|Date|Deadline (optional)|Notes|Applies to accounts|Delete|Cancel|Save|Profile|Sign out|Language|Time zone|Time format|Edit event|No tasks or deadlines.|by|overdue|due|me|Something went wrong.|Enter a title and a date.|Done|Open|For me|All|Priority|Normal|Important|Urgent|Search title or notes…|Pin|Unpin|Reopen|Status|Idea|In progress|Pinned|Pin events with 📌 to see their countdown here.|Delete “{t}”?|Only the creator can delete',
  fr: 'Aujourd’hui|Nouvel événement|Tâches & échéances|Titre|Date|Échéance (facultatif)|Notes|Concerne les comptes|Supprimer|Annuler|Enregistrer|Profil|Se déconnecter|Langue|Fuseau horaire|Format de l’heure|Modifier l’événement|Aucune tâche ni échéance.|par|en retard|échéance|moi|Une erreur s’est produite.|Saisissez un titre et une date.|Terminé|Ouvert|Pour moi|Tous|Priorité|Normale|Importante|Urgente|Rechercher titre ou note…|Épingler|Détacher|Rouvrir|Statut|Idée|En cours|Épinglés|Épinglez des événements avec 📌 pour voir leur compte à rebours ici.|Supprimer « {t} » ?|Seul le créateur peut supprimer',
  es: 'Hoy|Nuevo evento|Tareas y plazos|Título|Fecha|Plazo (opcional)|Notas|Aplica a las cuentas|Eliminar|Cancelar|Guardar|Perfil|Cerrar sesión|Idioma|Zona horaria|Formato de hora|Editar evento|No hay tareas ni plazos.|de|vencido|vence|yo|Algo salió mal.|Introduce un título y una fecha.|Hecho|Abierto|Para mí|Todos|Prioridad|Normal|Importante|Urgente|Buscar título o nota…|Fijar|Soltar|Reabrir|Estado|Idea|En curso|Fijados|Fija eventos con 📌 para ver aquí su cuenta atrás.|¿Eliminar «{t}»?|Solo el creador puede eliminar',
  it: 'Oggi|Nuovo evento|Attività e scadenze|Titolo|Data|Scadenza (facoltativa)|Note|Vale per gli account|Elimina|Annulla|Salva|Profilo|Esci|Lingua|Fuso orario|Formato ora|Modifica evento|Nessuna attività o scadenza.|di|scaduto|scade|io|Qualcosa è andato storto.|Inserisci titolo e data.|Fatto|Aperto|Per me|Tutti|Priorità|Normale|Importante|Urgente|Cerca titolo o nota…|Fissa|Rimuovi|Riapri|Stato|Idea|In corso|Fissati|Fissa gli eventi per vedere qui il conto alla rovescia.|Eliminare «{t}»?|Solo il creatore può eliminare',
  pt: 'Hoje|Novo evento|Tarefas e prazos|Título|Data|Prazo (opcional)|Notas|Vale para as contas|Excluir|Cancelar|Salvar|Perfil|Sair|Idioma|Fuso horário|Formato de hora|Editar evento|Sem tarefas ou prazos.|por|atrasado|vence|eu|Algo deu errado.|Informe título e data.|Concluído|Aberto|Para mim|Todos|Prioridade|Normal|Importante|Urgente|Buscar título ou nota…|Fixar|Soltar|Reabrir|Estado|Ideia|Em curso|Fixados|Fixe eventos para ver aqui a contagem decrescente.|Excluir “{t}”?|Só o criador pode excluir',
  nl: 'Vandaag|Nieuwe afspraak|Taken & deadlines|Titel|Datum|Deadline (optioneel)|Notities|Geldt voor accounts|Verwijderen|Annuleren|Opslaan|Profiel|Uitloggen|Taal|Tijdzone|Tijdnotatie|Afspraak bewerken|Geen taken of deadlines.|door|verlopen|deadline|ik|Er ging iets mis.|Voer titel en datum in.|Klaar|Open|Voor mij|Alle|Prioriteit|Normaal|Belangrijk|Urgent|Zoek titel of notitie…|Vastpinnen|Losmaken|Heropenen|Status|Idee|In uitvoering|Vastgepind|Pin afspraken met 📌 om hier de aftelling te zien.|“{t}” verwijderen?|Alleen de maker kan verwijderen',
  pl: 'Dziś|Nowe wydarzenie|Zadania i terminy|Tytuł|Data|Termin (opcjonalnie)|Notatki|Dotyczy kont|Usuń|Anuluj|Zapisz|Profil|Wyloguj|Język|Strefa czasowa|Format czasu|Edytuj wydarzenie|Brak zadań i terminów.|od|po terminie|termin|ja|Coś poszło nie tak.|Podaj tytuł i datę.|Gotowe|Otwarte|Dla mnie|Wszystkie|Priorytet|Normalny|Ważny|Pilny|Szukaj tytułu lub notatki…|Przypnij|Odepnij|Otwórz ponownie|Status|Pomysł|W toku|Przypięte|Przypnij wydarzenia z 📌, aby zobaczyć tu odliczanie.|Usunąć „{t}”?|Tylko twórca może usunąć',
  tr: 'Bugün|Yeni etkinlik|Görevler ve tarihler|Başlık|Tarih|Son tarih (isteğe bağlı)|Notlar|Geçerli hesaplar|Sil|İptal|Kaydet|Profil|Çıkış yap|Dil|Saat dilimi|Saat biçimi|Etkinliği düzenle|Görev veya son tarih yok.|ekleyen|gecikmiş|son tarih|ben|Bir şeyler ters gitti.|Başlık ve tarih girin.|Tamamlandı|Açık|Bana ait|Tümü|Öncelik|Normal|Önemli|Acil|Başlık veya not ara…|Sabitle|Sabitlemeyi kaldır|Yeniden aç|Durum|Fikir|Devam ediyor|Sabitlenenler|Geri sayımı burada görmek için etkinlikleri 📌 ile sabitle.|“{t}” silinsin mi?|Yalnızca oluşturan silebilir',
  ru: 'Сегодня|Новое событие|Задачи и дедлайны|Название|Дата|Дедлайн (необязательно)|Заметки|Для аккаунтов|Удалить|Отмена|Сохранить|Профиль|Выйти|Язык|Часовой пояс|Формат времени|Изменить событие|Задач и дедлайнов нет.|от|просрочено|срок|я|Что-то пошло не так.|Укажите название и дату.|Готово|Открыто|Мои|Все|Приоритет|Обычный|Важный|Срочный|Поиск по названию или заметке…|Закрепить|Открепить|Открыть снова|Статус|Идея|В работе|Закреплённые|Закрепляйте события через 📌, чтобы видеть здесь обратный отсчёт.|Удалить «{t}»?|Удалить может только автор',
};

(function () {
  const byID = (id) => document.getElementById(id)

  let currentUser
  let allEvents = []
  let allUsers = []
  let shownMonth = new Date()
  let eventBeingEdited = null
  let eventBeingViewed = null
  let sheetFilter = localStorage.getItem('sc_filter') || 'all'
  let searchText = ''
  let isRefreshing = false
  
  const loadPinnedIds = () => {
    try {
      const storedIds = JSON.parse(localStorage.getItem('sc_pinned_items') || 'null')

      if (Array.isArray(storedIds)) return storedIds.map(String)
    } catch {}

    const legacySinglePin = localStorage.getItem('sc_pinned_item')
    return legacySinglePin ? [legacySinglePin] : []
  }

  let pinnedIds = loadPinnedIds()
  let lastPinnedSignature = ''

  const savePins = () => {
    localStorage.setItem('sc_pinned_items', JSON.stringify(pinnedIds))
    localStorage.removeItem('sc_pinned_item')
  }

  const isIdPinned = (id) => pinnedIds.includes(String(id))


  
  const currentLanguage = () => (currentUser && TRANSLATION[currentUser.language] ? currentUser.language : 'en')

  const translate = (textKey) => TRANSLATION[currentLanguage()].split('|')[TEXT_KEYS.indexOf(textKey)]

  const apiRequest = async (method, url, bodyData) => {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: bodyData ? JSON.stringify(bodyData) : undefined,
    })
    const data = await response.json().catch(() => ({}))

    if (!response.ok) throw new Error(data.error || 'server')
    return data
  }

  const applyTranslations = () => {
    document.documentElement.lang = currentLanguage()
    document.querySelectorAll('[data-i]').forEach((element) => (element.textContent = translate(element.dataset.i)))

    byID('vDateLbl').textContent = translate('evDate')
    byID('vClose').textContent = translate('cancel')

    if (currentUser) byID('eTz').textContent = '(' + currentUser.timezone + ')'

    byID('qSearch').placeholder = translate('search')

    for (const selectId of ['eStatus', 'vStatusSel']) {
      for (const option of byID(selectId).options) option.textContent = statusLabel(option.value)
    }

    for (const option of byID('ePrio').options) option.textContent = priorityLabel(option.value)
  }


  
  const timezoneOffsetMs = (timestampMs, timeZone) => {
    const dateParts = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone,
        hourCycle: 'h23',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
      })
        .formatToParts(timestampMs)
        .map((part) => [part.type, +part.value]),
    )

    return Date.UTC(dateParts.year, dateParts.month - 1, dateParts.day, dateParts.hour, dateParts.minute, dateParts.second) - Math.floor(timestampMs / 1000) * 1000
  }

  function localInputToUtcIso(localDateTime, timeZone) {
    const [datePart, timePart] = localDateTime.split('T')
    const [year, month, day] = datePart.split('-').map(Number)
    const [hour, minute] = timePart.split(':').map(Number)

    const wallClockMs = Date.UTC(year, month - 1, day, hour, minute)
    let utcMs = wallClockMs - timezoneOffsetMs(wallClockMs, timeZone)
    utcMs = wallClockMs - timezoneOffsetMs(utcMs, timeZone)

    return new Date(utcMs).toISOString()
  }

  function utcIsoToLocalInput(isoString, timeZone) {
    const dateParts = Object.fromEntries(
      new Intl.DateTimeFormat('en-CA', {
        timeZone,
        hourCycle: 'h23',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      })
        .formatToParts(new Date(isoString))
        .map((part) => [part.type, part.value]),
    )

    return `${dateParts.year}-${dateParts.month}-${dateParts.day}T${dateParts.hour}:${dateParts.minute}`
  }

  const formatDeadline = (isoString) =>
    new Intl.DateTimeFormat(currentLanguage(), {
      timeZone: currentUser.timezone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
      hour12: currentUser.time_format === '12',
    }).format(new Date(isoString))

  const formatDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`


  
  function getTargetMs(event) {
    if (event.deadline) return new Date(event.deadline).getTime()

    const [year, month, day] = event.event_date.split('-').map(Number)

    return new Date(year, month - 1, day, 23, 59, 59).getTime()
  }

  function formatEndedAt(event) {
    if (!currentUser) return event.event_date
    if (event.deadline) return formatDeadline(event.deadline)

    const [year, month, day] = event.event_date.split('-').map(Number)

    return new Intl.DateTimeFormat(currentLanguage(), {
      timeZone: currentUser.timezone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(year, month - 1, day))
  }

  function formatCountdown(remainingMs) {
    if (remainingMs <= 0) return '00:00:00'

    const totalSeconds = Math.floor(remainingMs / 1000)
    const days = Math.floor(totalSeconds / 86400)
    const hours = Math.floor((totalSeconds % 86400) / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    const clockText = [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':')

    return days > 0 ? `${days}d ${clockText}` : clockText
  }


  
  function isAssignedToMe(event) {
    if (!event.users || !event.users.length) return true

    return event.created_by === currentUser.id || event.users.includes(currentUser.id)
  }

  const PRIORITIES = ['normal', 'important', 'urgent']
  const STATUSES = ['idea', 'progress', 'open']

  const priorityOf = (event) => (PRIORITIES.includes(event.priority) ? event.priority : 'normal')
  const statusOf = (event) => (STATUSES.includes(event.status) ? event.status : 'open')
  const statusLabel = (status) => translate({ idea: 'sIdea', progress: 'sProgress', open: 'open' }[status])
  const priorityLabel = (priority) => translate({ normal: 'pNormal', important: 'pImportant', urgent: 'pUrgent' }[priority])

  const doneUserIds = (event) => event.done || []
  const isDoneByMe = (event) => doneUserIds(event).includes(currentUser.id)
  const participantIds = (event) => (event.users && event.users.length ? event.users : [event.created_by])
  const doneProgress = (event) => [participantIds(event).filter((id) => doneUserIds(event).includes(id)).length, participantIds(event).length]
  const isForMe = (event) => (event.users && event.users.length ? event.users.includes(currentUser.id) : event.created_by === currentUser.id)
  const usernameOf = (id) => (allUsers.find((user) => user.id === id) || {}).username

  function replaceEvent(updatedEvent) {
    allEvents = allEvents.map((event) => (event.id === updatedEvent.id ? updatedEvent : event))
  }

  async function toggleDone(event, isDone) {
    try {
      const updatedEvent = await apiRequest('PUT', '/api/events/' + event.id + '/done', { done: isDone })

      replaceEvent(updatedEvent)

      if (eventBeingViewed && eventBeingViewed.id === updatedEvent.id) {
        eventBeingViewed = updatedEvent
        if (byID('dView').open) fillView(updatedEvent)
      }

      render()
    } catch {
      render()
    }
  }

  function togglePin(id) {
    id = String(id)
    pinnedIds = isIdPinned(id) ? pinnedIds.filter((pinnedId) => pinnedId !== id) : [...pinnedIds, id]

    savePins()
    render()

    if (eventBeingViewed && byID('dView').open) syncViewButtons(eventBeingViewed)
  }


  
  function renderPinnedPanel() {
    const pinnedListEl = byID('pinnedList')

    if (!pinnedListEl || !currentUser) return

    const now = Date.now()
    const pinnedEvents = pinnedIds
      .map((id) => allEvents.find((event) => String(event.id) === id))
      .filter(Boolean)
      .sort((first, second) => getTargetMs(first) - getTargetMs(second))
    const signature = currentLanguage() + '|' + pinnedEvents.map((event) => `${event.id}:${event.title}:${getTargetMs(event)}:${priorityOf(event)}:${isDoneByMe(event)}`).join('|')

    if (signature !== lastPinnedSignature) {
      lastPinnedSignature = signature
      pinnedListEl.innerHTML = ''

      if (!pinnedEvents.length) {
        const emptyHint = document.createElement('p')

        emptyHint.className = 'pin-empty'
        emptyHint.textContent = translate('noPins')
        pinnedListEl.append(emptyHint)
      }

      pinnedEvents.forEach((event) => {
        const row = document.createElement('div')

        row.className = 'pin-row' + (priorityOf(event) !== 'normal' ? ' p-' + priorityOf(event) : '') + (isDoneByMe(event) ? ' is-done' : '')
        row.innerHTML = '<div class="pin-meta"><b></b><small></small></div><span class="pin-clock"></span><button type="button" class="unpin">×</button>'
        row.querySelector('b').textContent = event.title
        row.querySelector('small').textContent = formatEndedAt(event)

        const clockEl = row.querySelector('.pin-clock')
        clockEl.dataset.ts = getTargetMs(event)

        const unpinButton = row.querySelector('.unpin')
        unpinButton.title = translate('unpin')
        unpinButton.setAttribute('aria-label', translate('unpin'))
        unpinButton.onclick = (clickEvent) => {
          clickEvent.stopPropagation()
          togglePin(event.id)
        }

        row.onclick = () => openView(event)
        pinnedListEl.append(row)
      })
    }

    pinnedListEl.querySelectorAll('.pin-clock').forEach((clockEl) => {
      const remainingMs = +clockEl.dataset.ts - now

      clockEl.textContent = formatCountdown(remainingMs)
      clockEl.classList.toggle('over', remainingMs <= 0)
    })
  }

  setInterval(renderPinnedPanel, 1000)


  
  function syncViewButtons(event) {
    const isPinned = isIdPinned(event.id)
    const pinButton = byID('vPin')

    pinButton.classList.toggle('active', isPinned)
    pinButton.textContent = '📌 ' + (isPinned ? translate('unpin') : translate('pin'))

    const isDone = isDoneByMe(event)

    byID('vDone').textContent = isDone ? translate('reopen') : translate('done')
    byID('vDone').classList.toggle('primary', !isDone)

    const deleteButton = byID('vDel')

    if (deleteButton) {
      deleteButton.classList.remove('hidden')
      deleteButton.textContent = translate('delete')
    }

    const editButton = byID('vEdit')
    const isOwner = event.created_by === currentUser.id

    editButton.classList.toggle('hidden', !isOwner)
    editButton.textContent = translate('editEv')
  }

  function fillView(event) {
    eventBeingViewed = event
    byID('vTitle').textContent = event.title
    byID('vDateVal').textContent = event.event_date

    if (event.deadline) {
      byID('vDlRow').classList.remove('hidden')
      byID('vDlVal').textContent = formatDeadline(event.deadline)
    } else {
      byID('vDlRow').classList.add('hidden')
      byID('vDlVal').textContent = ''
    }

    const assignedNames = (event.users || []).map(usernameOf).filter(Boolean)

    byID('vUsersVal').textContent = assignedNames.length ? assignedNames.join(', ') : '—'
    byID('vNotesVal').textContent = event.notes && event.notes.trim() ? event.notes : '—'
    byID('vPrio').textContent = priorityLabel(priorityOf(event))
    byID('vStatusSel').value = statusOf(event)

    const [doneCount, totalCount] = doneProgress(event)
    const doneNames = participantIds(event)
      .filter((id) => doneUserIds(event).includes(id))
      .map(usernameOf)
      .filter(Boolean)
      .join(', ')

    byID('vStatus').textContent = `${doneCount}/${totalCount}` + (doneNames ? ' · ' + doneNames : '')

    syncViewButtons(event)
  }

  function openView(event) {
    fillView(event)
    byID('dView').showModal()
  }

  byID('vStatusSel').onchange = async () => {
    if (!eventBeingViewed) return

    try {
      const updatedEvent = await apiRequest('PUT', '/api/events/' + eventBeingViewed.id + '/status', { status: byID('vStatusSel').value })

      replaceEvent(updatedEvent)
      fillView(updatedEvent)
      render()
    } catch {
      fillView(eventBeingViewed)
    }
  }

  byID('vDone').onclick = () => {
    if (eventBeingViewed) toggleDone(eventBeingViewed, !isDoneByMe(eventBeingViewed))
  }

  if (byID('vDel')) {
    byID('vDel').onclick = async () => {
      if (eventBeingViewed) await removeEvent(eventBeingViewed)
    }
  }

  byID('vPin').onclick = () => {
    if (eventBeingViewed) togglePin(eventBeingViewed.id)
  }

  byID('vEdit').onclick = () => {
    if (!eventBeingViewed) return

    const eventToEdit = eventBeingViewed

    byID('dView').close()
    openEditDialog(eventToEdit)
  }

  byID('vClose').onclick = () => byID('dView').close()


  
  function renderCalendar() {
    const year = shownMonth.getFullYear()
    const month = shownMonth.getMonth()
    const grid = byID('grid')
    const leadingDays = (new Date(year, month, 1).getDay() + 6) % 7
    const todayKey = formatDateKey(new Date())

    byID('mTitle').textContent = new Intl.DateTimeFormat(currentLanguage(), { month: 'long', year: 'numeric' }).format(shownMonth)
    grid.innerHTML = ''

    for (let weekday = 0; weekday < 7; weekday++) {
      const weekdayCell = document.createElement('div')

      weekdayCell.className = 'dow'
      weekdayCell.textContent = new Intl.DateTimeFormat(currentLanguage(), { weekday: 'short' }).format(new Date(2024, 0, 1 + weekday))
      grid.append(weekdayCell)
    }

    for (let cellIndex = 0; cellIndex < 42; cellIndex++) {
      const cellDate = new Date(year, month, 1 - leadingDays + cellIndex)
      const dateKey = formatDateKey(cellDate)
      const dayCell = document.createElement('div')

      dayCell.className = 'day' + (cellDate.getMonth() !== month ? ' off' : '') + (dateKey === todayKey ? ' today' : '')
      dayCell.innerHTML = `<span class="n">${cellDate.getDate()}</span>`

      allEvents
        .filter((event) => event.event_date === dateKey)
        .forEach((event) => {
          const chipButton = document.createElement('button')

          chipButton.className = 'chip' + (event.deadline ? ' dl' : '') + (priorityOf(event) !== 'normal' ? ' p-' + priorityOf(event) : '') + (isDoneByMe(event) ? ' is-done' : '')
          chipButton.textContent = event.title
          chipButton.title = event.title
          chipButton.onclick = (clickEvent) => {
            clickEvent.stopPropagation()
            openEditDialog(event)
          }
          dayCell.append(chipButton)
        })

      dayCell.onclick = () => openEditDialog(null, dateKey)
      grid.append(dayCell)
    }
  }

  function renderTaskList() {
    const now = Date.now()
    const searchQuery = searchText.trim().toLowerCase()

    document.querySelectorAll('#fSeg button').forEach((button) => button.classList.toggle('on', button.dataset.f === sheetFilter))

    let visibleEvents = allEvents.filter(isAssignedToMe)

    if (sheetFilter === 'me') visibleEvents = visibleEvents.filter(isForMe)
    if (sheetFilter === 'open') visibleEvents = visibleEvents.filter((event) => !isDoneByMe(event))

    if (searchQuery) {
      visibleEvents = visibleEvents.filter((event) => (event.title + ' ' + (event.notes || '')).toLowerCase().includes(searchQuery))
    } else if (sheetFilter !== 'open') {
      visibleEvents = visibleEvents.filter((event) => getTargetMs(event) > now - 7 * 864e5)
    }

    const sortRank = (event) => (isIdPinned(event.id) ? 0 : isDoneByMe(event) ? 2 : 1)

    visibleEvents.sort((first, second) => sortRank(first) - sortRank(second) || getTargetMs(first) - getTargetMs(second))

    byID('dl').innerHTML = visibleEvents.length ? '' : `<p style="color:var(--muted)">${translate('empty')}</p>`

    visibleEvents.forEach((event) => {
      const isPinned = isIdPinned(event.id)
      const isDone = isDoneByMe(event)
      const priority = priorityOf(event)
      const isOverdue = !!event.deadline && !isDone && new Date(event.deadline) < now
      const assignedNames = (event.users || []).map(usernameOf).filter(Boolean).join(', ')
      const timeLabel = event.deadline ? `${isOverdue ? translate('late') : translate('due')}: ${formatDeadline(event.deadline)}` : event.event_date
      const notePreview = event.notes && event.notes.trim() ? `<div class="sheet-notes"></div>` : ''

      const card = document.createElement('div')

      card.className = 'item' + (isPinned ? ' pinned' : '') + (isDone ? ' is-done' : '') + (priority !== 'normal' ? ' p-' + priority : '')
      card.innerHTML = `<div class="item-head"><div class="item-title"><input type="checkbox" class="done-cb"><b></b></div><div class="item-tags"></div></div><small class="${isOverdue ? 'late' : ''}"></small>${notePreview}<br><small></small>`

      const doneCheckbox = card.querySelector('.done-cb')

      doneCheckbox.checked = isDone
      doneCheckbox.title = translate('done')
      doneCheckbox.setAttribute('aria-label', translate('done'))
      doneCheckbox.onclick = (clickEvent) => clickEvent.stopPropagation()
      doneCheckbox.onchange = () => toggleDone(event, doneCheckbox.checked)

      card.querySelector('b').textContent = event.title

      const tagContainer = card.querySelector('.item-tags')

      if (priority !== 'normal') {
        const priorityBadge = document.createElement('span')

        priorityBadge.className = 'badge p-' + priority
        priorityBadge.textContent = priorityLabel(priority)
        tagContainer.append(priorityBadge)
      }

      const [doneCount, totalCount] = doneProgress(event)
      const statusBadge = document.createElement('span')

      statusBadge.className = 'badge ' + (isDone ? 'done' : statusOf(event))
      statusBadge.textContent = (isDone ? translate('done') : statusLabel(statusOf(event))) + (totalCount > 1 ? ` ${doneCount}/${totalCount}` : '')
      tagContainer.append(statusBadge)

      const pinButton = document.createElement('button')

      pinButton.type = 'button'
      pinButton.className = 'pin-mini' + (isPinned ? ' active' : '')
      pinButton.textContent = '📌'
      pinButton.title = isPinned ? translate('unpin') : translate('pin')
      pinButton.setAttribute('aria-label', pinButton.title)
      pinButton.setAttribute('aria-pressed', isPinned)
      pinButton.onclick = (clickEvent) => {
        clickEvent.stopPropagation()
        togglePin(event.id)
      }
      tagContainer.append(pinButton)

      const smallLines = card.querySelectorAll('small')

      smallLines[0].textContent = timeLabel
      if (notePreview) card.querySelector('.sheet-notes').textContent = event.notes.trim()
      smallLines[smallLines.length - 1].textContent = `${translate('by')} ${event.creator}${assignedNames ? ' → ' + assignedNames : ''}`

      card.onclick = () => openView(event)
      byID('dl').append(card)
    })
  }

  function render() {
    renderCalendar()
    renderTaskList()
    renderPinnedPanel()
  }

  byID('prev').onclick = () => {
    shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() - 1, 1)
    render()
  }

  byID('next').onclick = () => {
    shownMonth = new Date(shownMonth.getFullYear(), shownMonth.getMonth() + 1, 1)
    render()
  }

  byID('bToday').onclick = () => {
    shownMonth = new Date()
    render()
  }

  byID('bNew').onclick = () => openEditDialog(null, formatDateKey(new Date()))

  document.querySelectorAll('#fSeg button').forEach((button) => {
    button.onclick = () => {
      sheetFilter = button.dataset.f
      localStorage.setItem('sc_filter', sheetFilter)
      render()
    }
  })

  byID('qSearch').oninput = (inputEvent) => {
    searchText = inputEvent.target.value
    render()
  }

  

  function openEditDialog(event, defaultDate) {
    eventBeingEdited = event

    const isOwner = !event || event.created_by === currentUser.id

    byID('evH').textContent = event ? translate('editEv') : translate('newEvent')
    byID('eErr').textContent = ''
    byID('eTitle').value = event ? event.title : ''
    byID('eDate').value = event ? event.event_date : defaultDate
    byID('eNotes').value = event ? event.notes || '' : ''
    byID('eDl').value = event && event.deadline ? utcIsoToLocalInput(event.deadline, currentUser.timezone) : ''
    byID('ePrio').value = event ? priorityOf(event) : 'normal'
    byID('eStatus').value = event ? statusOf(event) : 'idea'

    byID('eUsers').innerHTML = ''

    allUsers.forEach((user) => {
      const userRow = document.createElement('label')
      const userCheckbox = document.createElement('input')

      userCheckbox.type = 'checkbox'
      userCheckbox.value = user.id
      userCheckbox.checked = event ? event.users.includes(user.id) : false

      userRow.append(userCheckbox, document.createTextNode(user.username + (user.id === currentUser.id ? ' (' + translate('me') + ')' : '')))
      byID('eUsers').append(userRow)
    })

    document.querySelectorAll('#dEv input,#dEv textarea,#dEv select').forEach((field) => (field.disabled = !isOwner))
    byID('eSave').classList.toggle('hidden', !isOwner)
    byID('eDel').classList.toggle('hidden', !event)
    byID('dEv').showModal()
  }

  byID('eCancel').onclick = () => byID('dEv').close()

  byID('eSave').onclick = async () => {
    const title = byID('eTitle').value.trim()
    const eventDate = byID('eDate').value

    if (!title || !eventDate) {
      byID('eErr').textContent = translate('eEv')
      return
    }

    const requestBody = {
      title,
      event_date: eventDate,
      notes: byID('eNotes').value,
      priority: byID('ePrio').value,
      status: byID('eStatus').value,
      deadline: byID('eDl').value ? localInputToUtcIso(byID('eDl').value, currentUser.timezone) : null,
      users: [...document.querySelectorAll('#eUsers input:checked')].map((checkbox) => +checkbox.value),
    }

    try {
      const savedEvent = eventBeingEdited
        ? await apiRequest('PUT', '/api/events/' + eventBeingEdited.id, requestBody)
        : await apiRequest('POST', '/api/events', requestBody)

      allEvents = allEvents.filter((event) => event.id !== savedEvent.id).concat(savedEvent)
      byID('dEv').close()
      render()
    } catch {
      byID('eErr').textContent = translate('eGen')
    }
  }


  
  function confirmDelete(message) {
    return new Promise((resolve) => {
      const confirmDialog = byID('dConfirm')

      byID('cTitle').textContent = translate('delete')
      byID('cMsg').textContent = message
      byID('cNo').textContent = translate('cancel')
      byID('cYes').textContent = translate('delete')

      const finish = (confirmed) => {
        confirmDialog.removeEventListener('close', onDialogClose)
        if (confirmDialog.open) confirmDialog.close()
        resolve(confirmed)
      }
      const onDialogClose = () => finish(false)

      byID('cYes').onclick = () => finish(true)
      byID('cNo').onclick = () => finish(false)
      confirmDialog.addEventListener('close', onDialogClose)
      confirmDialog.showModal()
    })
  }

  async function removeEvent(event) {
    if (!event) return false

    const confirmed = await confirmDelete(translate('delConfirm').replace('{t}', event.title))

    if (!confirmed) return false

    try {
      await apiRequest('DELETE', '/api/events/' + event.id)

      pinnedIds = pinnedIds.filter((pinnedId) => pinnedId !== String(event.id))
      savePins()
      allEvents = allEvents.filter((existingEvent) => existingEvent.id !== event.id)

      if (eventBeingViewed && eventBeingViewed.id === event.id && byID('dView').open) byID('dView').close()

      render()
      return true
    } catch {
      render()
      return false
    }
  }

  byID('eDel').onclick = async () => {
    if (await removeEvent(eventBeingEdited)) byID('dEv').close()
  }



  byID('sLang').innerHTML = Object.keys(TRANSLATION)
    .map((languageCode) => `<option value="${languageCode}">${new Intl.DisplayNames([languageCode], { type: 'language' }).of(languageCode)}</option>`)
    .join('')

  const timezoneNames = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : ['UTC']

  byID('bSet').onclick = () => {
    const timezoneOptions = timezoneNames.includes(currentUser.timezone) ? timezoneNames : [currentUser.timezone, ...timezoneNames]

    byID('sTz').innerHTML = timezoneOptions.map((timezoneName) => `<option>${timezoneName}</option>`).join('')
    byID('sLang').value = currentLanguage()
    byID('sTz').value = currentUser.timezone
    byID('sFmt').value = currentUser.time_format
    byID('dSet').showModal()
  }

  byID('sCancel').onclick = () => byID('dSet').close()

  byID('sSave').onclick = async () => {
    currentUser = await apiRequest('PUT', '/api/me', {
      language: byID('sLang').value,
      timezone: byID('sTz').value,
      time_format: byID('sFmt').value,
    })

    localStorage.setItem('sc_lang', currentUser.language)
    byID('dSet').close()
    applyTranslations()
    render()
  }

  byID('bOut').onclick = async () => {
    await apiRequest('POST', '/api/logout')
    location.reload()
  }



  async function refresh() {
    if (isRefreshing || !currentUser) return

    isRefreshing = true

    try {
      const [freshUsers, freshEvents] = await Promise.all([apiRequest('GET', '/api/users'), apiRequest('GET', '/api/events')])

      allUsers = freshUsers
      allEvents = freshEvents

      const validPinnedIds = pinnedIds.filter((id) => allEvents.some((event) => String(event.id) === id))

      if (validPinnedIds.length !== pinnedIds.length) {
        pinnedIds = validPinnedIds
        savePins()
      }

      if (eventBeingViewed) {
        const updatedViewedEvent = allEvents.find((event) => event.id === eventBeingViewed.id)

        if (byID('dView').open) {
          if (updatedViewedEvent) fillView(updatedViewedEvent)
          else byID('dView').close()
        } else if (updatedViewedEvent) {
          eventBeingViewed = updatedViewedEvent
        }
      }

      render()
    } catch (error) {
      if (error.message === 'auth') location.reload()
    } finally {
      isRefreshing = false
    }
  }

  function startLive() {
    if (window.EventSource) {
      const eventSource = new EventSource('/api/stream')

      eventSource.onmessage = () => refresh()
    }

    setInterval(refresh, 30000)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refresh()
    })
  }



  window.SyncCal = {
    start: async (user) => {
      currentUser = user
      applyTranslations()
      byID('who').textContent = currentUser.username

      const [loadedUsers, loadedEvents] = await Promise.all([apiRequest('GET', '/api/users'), apiRequest('GET', '/api/events')])

      allUsers = loadedUsers
      allEvents = loadedEvents
      render()
      startLive()
    },
  }
})()