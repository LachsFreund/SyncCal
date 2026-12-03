const U = {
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
const $ = (id) => document.getElementById(id);
let mode = 'login', lg = localStorage.getItem('sc_lang') || 'en';
if (!U[lg]) lg = 'en';

const api = async (m, u, b) => {
  const r = await fetch(u, { method: m, headers: { 'Content-Type': 'application/json' }, body: b ? JSON.stringify(b) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'server');
  return j;
};
function paint() {
  const s = U[lg].split('|');
  document.documentElement.lang = lg;
  $('tLogin').textContent = s[0]; $('tReg').textContent = s[1]; $('lbU').textContent = s[2];
  $('lbP').textContent = s[3]; $('lbK').textContent = s[4]; $('lGo').textContent = s[mode === 'login' ? 0 : 1]; $('lbR').textContent = s[6];
  $('lErr').dataset.msg = s[5];
  $('tLogin').classList.toggle('on', mode === 'login'); $('tReg').classList.toggle('on', mode === 'register');
}
$('lang').innerHTML = Object.keys(U).map((c) => `<option value="${c}">${new Intl.DisplayNames([c], { type: 'language' }).of(c)}</option>`).join('');
$('lang').value = lg;
$('lang').onchange = () => { lg = $('lang').value; localStorage.setItem('sc_lang', lg); paint(); };
$('tLogin').onclick = () => { mode = 'login'; paint(); };
$('tReg').onclick = () => { mode = 'register'; paint(); };

const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function decrypt(key) {
  const p = window.__SV_PAYLOAD, sub = crypto.subtle;
  const km = await sub.importKey('raw', new TextEncoder().encode(key), 'PBKDF2', false, ['deriveKey']);
  const k = await sub.deriveKey({ name: 'PBKDF2', salt: b64(p.s), iterations: p.n, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const buf = await sub.decrypt({ name: 'AES-GCM', iv: b64(p.i) }, k, b64(p.c));
  const txt = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  return JSON.parse(txt);
}
function start(pl, me) {
  $('login').remove();
  $('root').innerHTML = pl.h;
  const s = document.createElement('script'); s.textContent = pl.j; document.body.append(s);
  window.SyncCal.start(me);
}
async function go() {
  $('lErr').textContent = ''; $('lGo').disabled = true;
  try {
    const key = $('lKey').value, remember = $('lRem').checked;
    const pl = await decrypt(key);                       // falscher Schlüssel -> Fehler
    const me = await api('POST', '/api/' + mode, {
      username: $('lUser').value.trim(), password: $('lPass').value, accessKey: key, remember,
      language: lg, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
    if (remember) localStorage.setItem('sc_key', key); else localStorage.removeItem('sc_key');
    start(pl, me);
  } catch (e) { $('lErr').textContent = $('lErr').dataset.msg; $('lGo').disabled = false; }
}
$('lGo').onclick = go;
['lUser', 'lPass', 'lKey'].forEach((i) => ($(i).onkeydown = (e) => { if (e.key === 'Enter') go(); }));
paint();

// "Angemeldet bleiben": Login überspringen, solange Cookie + gespeicherter Schlüssel gültig sind
(async () => {
  const saved = localStorage.getItem('sc_key');
  if (!saved) return;
  $('login').classList.add('hidden');
  let pl, me;
  try { pl = await decrypt(saved); me = await api('GET', '/api/me'); }
  catch { localStorage.removeItem('sc_key'); $('login').classList.remove('hidden'); return; } // z. B. Server neu gestartet
  start(pl, me);
})();
