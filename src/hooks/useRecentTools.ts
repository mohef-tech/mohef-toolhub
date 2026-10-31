import { addRecentTool, clearRecentTools, getRecentTools, RECENT_TOOLS_EVENT } from '@/lib/recent-tools'
import { getToolById } from '@/lib/tools-registry'
import type { Tool } from '@/types'
import { useEffect, useState } from 'react'

export function useRecentTools() {
  const [tools, setTools] = useState<Tool[]>([])

  function loadTools() {
    const ids = getRecentTools()
    const loaded = ids
      .map(id => getToolById(id))
      .filter((t): t is Tool => Boolean(t))
    setTools(loaded)
  }

  useEffect(() => {
    loadTools()

    function handleUpdate() {
      loadTools()
    }

    window.addEventListener(RECENT_TOOLS_EVENT, handleUpdate)
    window.addEventListener('storage', handleUpdate)

    return () => {
      window.removeEventListener(RECENT_TOOLS_EVENT, handleUpdate)
      window.removeEventListener('storage', handleUpdate)
    }
  }, [])

  return {
    recentTools: tools,
    recordUsage: addRecentTool,
    clearHistory: clearRecentTools,
  }
}

