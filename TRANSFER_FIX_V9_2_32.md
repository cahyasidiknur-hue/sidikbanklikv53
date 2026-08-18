# SIDIKBank v9.2.33 — Transfer Error Fix

Perbaikan hanya pada alur konfirmasi transfer:
- SERVICE STATUS hanya menjadi gate untuk BI-FAST.
- Transfer internal, RTGS, E-Wallet, dan Virtual Account tidak lagi memanggil endpoint status dengan code kosong.
- Jika `selectedServiceCode` kosong, PIN modal dibuka langsung dan transfer berjalan normal.
- BI-FAST tetap melakukan pemeriksaan status Google Sheet sebelum PIN dan backend tetap melakukan guard BI-FAST.
- Tombol Lanjutkan tidak lagi menunggu `serviceStatusLoading` untuk service yang bukan BI-FAST.
