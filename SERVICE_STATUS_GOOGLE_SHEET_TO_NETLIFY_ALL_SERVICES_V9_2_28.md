# SERVICE STATUS v9.2.28

Google Sheet `SERVICE STATUS` is the single source of truth.

Flow: Google Sheet -> Google Apps Script `/exec?action=service-status` -> Netlify `/api/service-status` -> frontend + server transaction guards.

Services synchronized: INTERNAL, INTERBANK, BI_FAST, QRIS, EWALLET, VIRTUAL_ACCOUNT, RTGS.

NORMAL + Enabled TRUE = allowed. MAINTENANCE/GANGGUAN or Enabled FALSE = blocked.

Netlify fetches the full snapshot in one request with cache disabled. Transfer and QRIS refresh every 5 seconds and re-check immediately before opening PIN / committing the transaction.

RTOL/RTGS now maps to service code RTGS. QRIS server payments are also guarded by Google Sheet status.
