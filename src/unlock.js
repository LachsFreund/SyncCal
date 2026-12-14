const LOGIN_TEXTS = {
  de: 'Anmelden|Registrieren|Benutzername|Passwort|Zugangsschlüssel|Anmeldung fehlgeschlagen. Benutzername, Passwort und Zugangsschlüssel prüfen.|Angemeldet bleiben',
  en: 'Sign in|Register|Username|Password|Access key|Sign-in failed. Check username, password and access key.|Stay signed in',
  fr: 'Se connecter|S’inscrire|Nom d’utilisateur|Mot de passe|Clé d’accès|Échec. Vérifiez identifiant, mot de passe et clé d’accès.|Rester connecté',
  es: 'Iniciar sesión|Registrarse|Usuario|Contraseña|Clave de acceso|Error. Revisa usuario, contraseña y clave de acceso.|Mantener la sesión iniciada',
  it: 'Accedi|Registrati|Nome utente|Password|Chiave di accesso|Accesso non riuscito. Controlla utente, password e chiave.|Resta connesso',
  pt: 'Entrar|Registrar|Usuário|Senha|Chave de acesso|Falha. Verifique usuário, senha e chave de acesso.|Manter conectado',
  nl: 'Inloggen|Registreren|Gebruikersnaam|Wachtwoord|Toegangssleutel|Mislukt. Controleer gebruikersnaam, wachtwoord en sleutel.|Ingelogd blijven',
  pl: 'Zaloguj|Zarejestruj|Nazwa użytkownika|Hasło|Klucz dostępu|Nie udało się. Sprawdź nazwę, hasło i klucz dostępu.|Pozostań zalogowany',
  tr: 'Giriş yap|Kayıt ol|Kullanıcı adı|Parola|Erişim anahtarı|Başarısız. Kullanıcı adı, parola ve anahtarı kontrol edin.|Oturumu açık tut',
  ru: 'Войти|Регистрация|Имя пользователя|Пароль|Ключ доступа|Не удалось. Проверьте имя, пароль и ключ доступа.|Оставаться в системе',
};
const byID = (id) => document.getElementById(id)

let formMode = 'login'
let loginLanguage = localStorage.getItem('sc_lang') || 'en'

if (!LOGIN_TEXTS[loginLanguage]) loginLanguage = 'en'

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



function applyLoginTexts() {
  const texts = LOGIN_TEXTS[loginLanguage].split('|')

  document.documentElement.lang = loginLanguage

  byID('tLogin').textContent = texts[0]
  byID('tReg').textContent = texts[1]
  byID('lbU').textContent = texts[2]
  byID('lbP').textContent = texts[3]
  byID('lbK').textContent = texts[4]
  byID('lGo').textContent = texts[formMode === 'login' ? 0 : 1]
  byID('lbR').textContent = texts[6]
  byID('lErr').dataset.errorMessage = texts[5]

  byID('tLogin').classList.toggle('on', formMode === 'login')
  byID('tReg').classList.toggle('on', formMode === 'register')
}

byID('lang').innerHTML = Object.keys(LOGIN_TEXTS)
  .map((languageCode) => `<option value="${languageCode}">${new Intl.DisplayNames([languageCode], { type: 'language' }).of(languageCode)}</option>`)
  .join('')
byID('lang').value = loginLanguage

byID('lang').onchange = () => {
  loginLanguage = byID('lang').value
  localStorage.setItem('sc_lang', loginLanguage)
  applyLoginTexts()
}

byID('tLogin').onclick = () => {
  formMode = 'login'
  applyLoginTexts()
}

byID('tReg').onclick = () => {
  formMode = 'register'
  applyLoginTexts()
}



const base64ToBytes = (base64Text) => Uint8Array.from(atob(base64Text), (character) => character.charCodeAt(0))

async function decryptApp(accessKey) {
  const payload = window.__SV_PAYLOAD
  const subtle = crypto.subtle

  const keyMaterial = await subtle.importKey('raw', new TextEncoder().encode(accessKey), 'PBKDF2', false, ['deriveKey'])
  const aesKey = await subtle.deriveKey(
    { name: 'PBKDF2', salt: base64ToBytes(payload.s), iterations: payload.n, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  )
  const decryptedBytes = await subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(payload.i) }, aesKey, base64ToBytes(payload.c))
  const jsonText = await new Response(new Blob([decryptedBytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()

  return JSON.parse(jsonText)
}



function launchApp(appContent, user) {
  byID('login').remove()
  byID('root').innerHTML = appContent.h

  const scriptElement = document.createElement('script')

  scriptElement.textContent = appContent.j
  document.body.append(scriptElement)

  window.SyncCal.start(user)
}



async function submitLogin() {
  byID('lErr').textContent = ''
  byID('lGo').disabled = true

  try {
    const accessKey = byID('lKey').value
    const stayLoggedIn = byID('lRem').checked

    const appContent = await decryptApp(accessKey)

    const user = await apiRequest('POST', '/api/' + formMode, {
      username: byID('lUser').value.trim(),
      password: byID('lPass').value,
      accessKey,
      remember: stayLoggedIn,
      language: loginLanguage,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    })

    if (stayLoggedIn) localStorage.setItem('sc_key', accessKey)
    else localStorage.removeItem('sc_key')

    launchApp(appContent, user)
  } catch {
    byID('lErr').textContent = byID('lErr').dataset.errorMessage
    byID('lGo').disabled = false
  }
}

byID('lGo').onclick = submitLogin

for (const fieldId of ['lUser', 'lPass', 'lKey']) {
  byID(fieldId).onkeydown = (keyEvent) => {
    if (keyEvent.key === 'Enter') submitLogin()
  }
}

applyLoginTexts()



async function tryAutoLogin() {
  const savedAccessKey = localStorage.getItem('sc_key')

  if (!savedAccessKey) return

  byID('login').classList.add('hidden')

  let appContent
  let user

  try {
    appContent = await decryptApp(savedAccessKey)
    user = await apiRequest('GET', '/api/me')
  } catch {
    localStorage.removeItem('sc_key')
    byID('login').classList.remove('hidden')
    return
  }

  launchApp(appContent, user)
}

tryAutoLogin()