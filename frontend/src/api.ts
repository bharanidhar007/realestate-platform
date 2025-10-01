const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

export async function fetchProperties(params: Record<string,string> = {}) {
  const query = new URLSearchParams(params).toString()
  const res = await fetch(`${API_BASE}/api/properties/?${query}`)
  if (!res.ok) throw new Error('Failed to fetch properties')
  return await res.json()
}

export async function fetchProperty(id: string) {
  const res = await fetch(`${API_BASE}/api/properties/${id}/`)
  if (!res.ok) throw new Error('Failed to fetch property')
  return await res.json()
}
