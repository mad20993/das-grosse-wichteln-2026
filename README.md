# Das Große Wichteln 2026

Private Familien-Wichtelaktion mit sieben vorgegebenen Teilnehmern, personalisierten Einladungslinks, Admin-Bereich und geheimer Ergebnisanzeige.

## Wichtig zur Sicherheit
- Das Projekt verwendet ausschließlich serverseitige Supabase-Zugriffe mit dem Service Role Key. Diesen Schlüssel niemals in `NEXT_PUBLIC_`-Variablen oder im Browser-Code hinterlegen.
- Die Teilnehmer- und Zuordnungstabellen haben Row Level Security aktiviert und keine öffentlichen Policies.
- Admin-Zugang ist über ein separates Passwort und eine signierte HttpOnly-Cookie-Sitzung geschützt.
- Einladungslinks sind zufällige geheime Tokens; in der Datenbank wird nur deren SHA-256-Hash gespeichert.

## Tabellen
Die SQL-Grundtabellen wurden im Supabase SQL Editor angelegt. Das Projekt erwartet die Tabellen `participants`, `invitations`, `assignments` und `draw_settings` wie im vorherigen Einrichtungsschritt.

## Lokal starten
1. `npm install`
2. `.env.example` nach `.env.local` kopieren und Werte eintragen.
3. `npm run dev`

## Vercel-Umgebungsvariablen
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only, geheim)
- `ADMIN_PASSWORD` (eigenes starkes Passwort)
- `SESSION_SECRET` (zufälliger Wert mit mindestens 32 Zeichen)
- `NEXT_PUBLIC_SITE_URL` (öffentliche Vercel-Adresse, ohne abschließenden Slash)

Admin: `/admin`
Teilnehmer: persönlicher Link `/?t=TOKEN`

Vor dem echten Einsatz muss die App auf Vercel deployed und mit den korrekten Umgebungsvariablen konfiguriert werden. Danach erst die Einladungslinks im Adminbereich generieren.
