# SIDIKBank v9.2.29 — BI-FAST Only Maintenance

- SERVICE STATUS enforcement is active only for BI_FAST in the transaction path.
- Other transfer services are not blocked by Google Sheet service status.
- BI_FAST is checked before PIN and again immediately before transaction insert.
- Login page polls BI_FAST status from `/api/service-status?code=BI_FAST`.
- When BI_FAST is MAINTENANCE or GANGGUAN, a scrolling marquee message appears at the top of the SIDIKBank login page.
- The marquee does not block login; it is informational.
- Google Sheet remains the source for BI_FAST status.
