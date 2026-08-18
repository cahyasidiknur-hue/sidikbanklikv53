import type { Config } from '@netlify/functions'

function getGoogleScriptUrl(): string {
  return String(process.env.GOOGLE_SCRIPT_URL || '')
    .trim().replace(/^['"]|['"]$/g, '').replace(/^GOOGLE_SCRIPT_URL\s*=\s*/i, '').trim()
}

function validUrl(value: string): boolean {
  return /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(value)
}

export default async (request: Request) => {
  const base = getGoogleScriptUrl()
  if (!base || !validUrl(base)) {
    return Response.json({ success: false, status: 'UNKNOWN', enabled: false, blocked: true, error: 'GOOGLE_SCRIPT_URL tidak tersedia atau tidak valid' }, { status: 503 })
  }
  try {
    const url = new URL(base)
    url.searchParams.set('action', 'sidikbank-status')
    url.searchParams.set('_ts', String(Date.now()))
    const response = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json', 'Cache-Control': 'no-cache, no-store, max-age=0, must-revalidate', Pragma: 'no-cache' } })
    const payload = await response.json().catch(() => ({})) as any
    if (!response.ok || payload?.success !== true) {
      return Response.json({ success: false, status: 'UNKNOWN', enabled: false, blocked: true, error: payload?.error || `Google Apps Script HTTP ${response.status}` }, { status: 503 })
    }
    return new Response(JSON.stringify({
      success: true,
      source: 'GOOGLE_SHEET',
      sheet: 'SIDIKBANK MAINTENANCE',
      status: String(payload.status || 'UNKNOWN').toUpperCase(),
      mode: String(payload.mode || 'OFFLINE').toUpperCase(),
      message: String(payload.message || ''),
      enabled: payload.enabled === true,
      blocked: payload.blocked === true,
      maintenance: payload.maintenance === true,
      scheduled: payload.scheduled === true,
      marquee: payload.marquee === true,
      startTime: payload.startTime || '',
      endTime: payload.endTime || '',
      updatedAt: payload.updatedAt || '',
      fetchedAt: new Date().toISOString(),
    }), { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0', Pragma: 'no-cache' } })
  } catch (error) {
    return Response.json({ success: false, status: 'UNKNOWN', enabled: false, blocked: true, error: String(error) }, { status: 503 })
  }
}

export const config: Config = { path: '/api/sidikbank-status', method: 'GET' }
