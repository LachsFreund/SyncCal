// minifiziert + obfuskiert src/app.js, .build/bundle.js, legt unverschlüsselt in dist/ ab.
const fs = require('fs')
const { minify } = require('terser')
const obfuscator = require('javascript-obfuscator')

async function buildBundle() {
  fs.mkdirSync('.build', { recursive: true })
  fs.mkdirSync('dist/js', { recursive: true })

  const minifiedApp = await minify(fs.readFileSync('src/app.js', 'utf8'), { compress: true, mangle: true })

  const obfuscatedApp = obfuscator
    .obfuscate(minifiedApp.code, {
      compact: true,
      stringArray: true,
      stringArrayThreshold: 0.8,
      stringArrayEncoding: ['base64'],
      identifierNamesGenerator: 'hexadecimal',
      splitStrings: true,
      splitStringsChunkLength: 8,
    })
    .getObfuscatedCode()

  fs.writeFileSync('.build/bundle.js', obfuscatedApp)

  const minifiedLoginScript = await minify(fs.readFileSync('src/unlock.js', 'utf8'))

  fs.writeFileSync('dist/js/unlock.js', minifiedLoginScript.code)
  fs.copyFileSync('src/unlock.html', 'dist/index.html')

  console.log('bundle.js + Entsperr-Seite erzeugt')
}

buildBundle().catch((error) => {
  console.error('Build fehlgeschlagen:', error)
  process.exit(1)
})
