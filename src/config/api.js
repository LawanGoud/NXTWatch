
import Cookies from "js-cookie"

const DEFAULT_BASE = import.meta.env.VITE_API_BASE_URL || ""

async function request(path, options = {}) {
  const base = DEFAULT_BASE
  const url = path.startsWith("http") ? path : `${base}${path}`
  const headers = options.headers ? { ...options.headers } : {}

  // attach JWT if present
  const token = Cookies.get("jwt_token")
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(url, { ...options, headers })

  // try JSON parse but don't throw on parse errors
  const contentType = res.headers.get("content-type") || ""
  let data = null
  if (contentType.includes("application/json")) {
    try {
      data = await res.json()
    } catch (e) {
      // ignore parse error
      data = null
    }
  } else {
    // if not JSON, return text
    data = await res.text().catch(() => null)
  }

  if (!res.ok) {
    const err = new Error(`HTTP ${res.status}`)
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

export default {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) =>
    request(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  put: (path, body) =>
    request(path, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
  del: (path) => request(path, { method: "DELETE" }),
}
