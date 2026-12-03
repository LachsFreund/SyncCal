/*
 * Verschlüsselt das (minifizierte + obfuskierte) Bundle und die App-Oberfläche mit dem Zugangsschlüssel.
 *
 *   Eingabe : .build/bundle.js    (minifiziert + obfuskiert, wird nie veröffentlicht)
 *             app.html            (Oberfläche der App, ohne <script>-Tags)
 *   Ausgabe : dist/js/payload.js  (window.__SV_PAYLOAD = { n, s, i, c })
 *   Danach wird .build/bundle.js GELÖSCHT, damit keine unverschlüsselte Kopie übrig bleibt
 *   (mit --keep bleibt sie erhalten).
 *
 * Woher kommt der Schlüssel?  (in dieser Reihenfolge)
 *   1. Umgebungsvariable ACCESS_KEY
 *   2. Datei .access-key im Projektordner (nicht ins Repository einchecken!)
 *   3. Eingabe im Terminal
 *
 * Verfahren: deflate-raw -> PBKDF2-HMAC-SHA256 (600 000 Runden, zufälliges Salt) -> AES-256-GCM (zufällige IV).
 */
const fs = require('fs');
const zlib = require('zlib');
const crypto = require('crypto');
const readline = require('readline');

const ITER = 600000;
const keep = process.argv.includes('--keep');

function ask() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes('Zugangsschlüssel')) process.stdout.write(s); };
    rl.question('Zugangsschlüssel: ', (a) => { rl.close(); process.stdout.write('\n'); resolve(a); });
  });
}
async function getKey() {
  if (process.env.ACCESS_KEY) return process.env.ACCESS_KEY;
  if (fs.existsSync('.access-key')) return fs.readFileSync('.access-key', 'utf8').trim();
  return (await ask()).trim();
}

(async () => {
  const key = await getKey();
  if (!key) { console.error('Kein Zugangsschlüssel angegeben.'); process.exit(1); }
  const plain = JSON.stringify({ h: fs.readFileSync('app.html', 'utf8'), j: fs.readFileSync('.build/bundle.js', 'utf8') });
  const salt = crypto.randomBytes(16), iv = crypto.randomBytes(12);
  const k = crypto.pbkdf2Sync(key, salt, ITER, 32, 'sha256');
  const c = crypto.createCipheriv('aes-256-gcm', k, iv);
  const ct = Buffer.concat([c.update(zlib.deflateRawSync(Buffer.from(plain))), c.final(), c.getAuthTag()]); // Tag hinten (WebCrypto-Format)
  const payload = { n: ITER, s: salt.toString('base64'), i: iv.toString('base64'), c: ct.toString('base64') };
  fs.mkdirSync('dist/js', { recursive: true });
  fs.writeFileSync('dist/js/payload.js', 'window.__SV_PAYLOAD=' + JSON.stringify(payload) + ';');
  if (!keep) fs.rmSync('.build/bundle.js', { force: true });
  console.log('dist/js/payload.js geschrieben' + (keep ? ' (bundle.js behalten)' : ', .build/bundle.js gelöscht'));
})();
