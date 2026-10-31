const STORAGE_KEY = 'mohef-recently-used'
const MAX_RECENT = 6
const EVENT_NAME = 'mohef:recent-tools-updated'

export function getRecentTools(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function addRecentTool(toolId: string): void {
  try {
    const current = getRecentTools().filter(id => id !== toolId)
    const updated = [toolId, ...current].slice(0, MAX_RECENT)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
    window.dispatchEvent(new Event(EVENT_NAME))
  } catch {
    // Graceful fallback jika localStorage dibatasi browser
  }
}

export function clearRecentTools(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
    window.dispatchEvent(new Event(EVENT_NAME))
  } catch {
    // Graceful fallback
  }
}

export { EVENT_NAME as RECENT_TOOLS_EVENT }
