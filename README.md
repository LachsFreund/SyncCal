# SyncCal

## Deploy auf Render
1. Ordner in ein GitHub-Repo pushen (`dist/`, `.build/`, `.access-key` sind per .gitignore ausgeschlossen).
2. Render → New → Blueprint → Repo wählen (`render.yaml`: Web Service + Postgres).
3. Environment-Variable **ACCESS_KEY** setzen. Sie wird zur Laufzeit für Login/Registrierung geprüft
   UND beim Build (`npm run build`) als Schlüssel für die Verschlüsselung der App benutzt.
   Ändert man ACCESS_KEY, muss neu deployt werden.

## Lokal
    echo "meinSchluessel" > .access-key
    npm install && npm run build
    ACCESS_KEY=meinSchluessel JWT_SECRET=x DATABASE_URL=postgres://... npm start
(`npm run build -- --keep` behält .build/bundle.js; `npm run encrypt` allein fragt den Schlüssel im Terminal ab.)
