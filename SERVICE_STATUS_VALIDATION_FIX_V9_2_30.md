# SERVICE STATUS Validation Fix v9.2.30

- Fixed `Pilih status layanan: NORMAL, GANGGUAN, atau MAINTENANCE` validation error during `repairLoggerSheets` / `formatLoggerSheet`.
- Existing/legacy Status values are normalized to NORMAL/GANGGUAN/MAINTENANCE before validation.
- Enabled values are normalized to TRUE/FALSE.
- SERVICE STATUS dropdown uses `setAllowInvalid(true)` so API/backfill values cannot crash formatting.
- Other sheet dropdown behavior is unchanged.
