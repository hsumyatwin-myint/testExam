const API_URL = import.meta.env.VITE_API_URL || ''
const REGISTER_ENDPOINT = import.meta.env.VITE_REGISTER_ENDPOINT || '/api/userdata/add'

function joinUrl(baseUrl, path) {
  if (!baseUrl) return path
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path
  return `${normalizedBase}/${normalizedPath}`
}

function getRegisterUrl() {
  if (REGISTER_ENDPOINT.startsWith('http://') || REGISTER_ENDPOINT.startsWith('https://')) {
    return REGISTER_ENDPOINT
  }
  return joinUrl(API_URL, REGISTER_ENDPOINT)
}

export async function registerUser(data) {
  const res = await fetch(getRegisterUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || err.message || 'Failed to register user')
  }

  return res.json().catch(() => ({}))
}
