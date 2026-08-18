# SIDIKBank v9.2.34 — SERVICE STATUS Google Sheet

Google Sheet `SERVICE STATUS` is the single source of truth for transfer services.

Mappings:
- INTERNAL -> Sesama Bank
- INTERBANK -> Antar Bank / Real Time Online
- BI_FAST -> Antar Bank / BI-FAST
- EWALLET -> E-Wallet
- VIRTUAL_ACCOUNT -> Virtual Account
- RTGS -> RTGS

The selected service is checked before PIN and again immediately before transaction creation.
Messages shown to the user come from the `Message` column of the selected service row.
If a service is missing from the Sheet or the Sheet cannot be read, the transaction is blocked (fail closed).
