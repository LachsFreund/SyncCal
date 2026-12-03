// Minifiziert + obfuskiert src/app.js -> .build/bundle.js (wird nie veröffentlicht)
// und legt die unverschlüsselte Entsperr-Seite in dist/ ab.
const fs = require('fs');
const { minify } = require('terser');
const Obf = require('javascript-obfuscator');
(async () => {
  fs.mkdirSync('.build', { recursive: true });
  fs.mkdirSync('dist/js', { recursive: true });
  const app = await minify(fs.readFileSync('src/app.js', 'utf8'), { compress: true, mangle: true });
  const obf = Obf.obfuscate(app.code, {
    compact: true, stringArray: true, stringArrayThreshold: 0.8, stringArrayEncoding: ['base64'],
    identifierNamesGenerator: 'hexadecimal', splitStrings: true, splitStringsChunkLength: 8,
  }).getObfuscatedCode();
  fs.writeFileSync('.build/bundle.js', obf);
  const unlock = await minify(fs.readFileSync('src/unlock.js', 'utf8'));
  fs.writeFileSync('dist/js/unlock.js', unlock.code);
  fs.copyFileSync('src/unlock.html', 'dist/index.html');
  console.log('bundle.js + Entsperr-Seite erzeugt');
})();
