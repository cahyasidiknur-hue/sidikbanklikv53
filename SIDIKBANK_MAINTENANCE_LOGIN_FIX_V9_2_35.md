# SIDIKBank v9.2.35 — Maintenance Login Google Sheet

Google Sheet `SIDIKBANK MAINTENANCE` adalah sumber status SIDIKBank. Netlify `/api/sidikbank-status` membaca Apps Script `action=sidikbank-status`. Login memeriksa endpoint tersebut sebelum `identityLogin`, sehingga maintenance benar-benar memblokir login. Pesan Google Sheet tampil sebagai marquee. Jika status tidak dapat diverifikasi, login fail-closed. BI-FAST/service status tetap terpisah.
