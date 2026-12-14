const fs = require('fs')
const zlib = require('zlib')
const crypto = require('crypto')
const readline = require('readline')

const PBKDF2_ITERATIONS = 600000
const keepBundle = process.argv.includes('--keep')

function askForKeyInTerminal() {
  return new Promise((resolve) => {
    const terminal = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true })

    terminal._writeToOutput = (text) => {
      if (text.includes('Zugangsschlüssel')) process.stdout.write(text)
    }

    terminal.question('Zugangsschlüssel: ', (typedKey) => {
      terminal.close()
      process.stdout.write('\n')
      resolve(typedKey)
    })
  })
}

async function getAccessKey() {
  if (process.env.ACCESS_KEY) return process.env.ACCESS_KEY
  if (fs.existsSync('.access-key')) return fs.readFileSync('.access-key', 'utf8').trim()

  return (await askForKeyInTerminal()).trim()
}

async function encryptApp() {
  const accessKey = await getAccessKey()

  if (!accessKey) {
    console.error('Kein Zugangsschlüssel angegeben.')
    process.exit(1)
  }

  const plainText = JSON.stringify({
    h: fs.readFileSync('app.html', 'utf8'),
    j: fs.readFileSync('.build/bundle.js', 'utf8'),
  })

  const salt = crypto.randomBytes(16)
  const initVector = crypto.randomBytes(12)
  const aesKey = crypto.pbkdf2Sync(accessKey, salt, PBKDF2_ITERATIONS, 32, 'sha256')
  const cipher = crypto.createCipheriv('aes-256-gcm', aesKey, initVector)

  const encryptedBytes = Buffer.concat([cipher.update(zlib.deflateRawSync(Buffer.from(plainText))), cipher.final(), cipher.getAuthTag()])

  const payload = {
    n: PBKDF2_ITERATIONS,
    s: salt.toString('base64'),
    i: initVector.toString('base64'),
    c: encryptedBytes.toString('base64'),
  }

  fs.mkdirSync('dist/js', { recursive: true })
  fs.writeFileSync('dist/js/payload.js', 'window.__SV_PAYLOAD=' + JSON.stringify(payload) + ';')

  if (!keepBundle) fs.rmSync('.build/bundle.js', { force: true })

  console.log('dist/js/payload.js geschrieben' + (keepBundle ? ' (bundle.js behalten)' : ', .build/bundle.js gelöscht'))
}

encryptApp().catch((error) => {
  console.error('Verschlüsselung fehlgeschlagen:', error)
  process.exit(1)
})