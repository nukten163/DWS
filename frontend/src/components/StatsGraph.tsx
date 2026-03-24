import { useEffect, useState } from 'react'
import { subDays, format, parseISO, isSameDay } from 'date-fns'

interface SessionStat {
  date: string; // 'YYYY-MM-DD'
  total_focus_minutes: number;
}

function StatsGraph() {
  const [stats, setStats] = useState<SessionStat[]>([])
  
  const fetchStats = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/stats/')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (e) {
      console.log('Backend not available yet', e)
    }
  }

  useEffect(() => {
    fetchStats()
    
    // Listen for custom event from App.tsx when session is saved
    const handleRefresh = () => fetchStats()
    window.addEventListener('sessionSaved', handleRefresh)
    return () => window.removeEventListener('sessionSaved', handleRefresh)
  }, [])

  // Generate last 90 days grid
  const days = Array.from({ length: 90 }).map((_, i) => {
    return subDays(new Date(), 89 - i)
  })

  // Get color based on minutes focused
  const getColor = (minutes: number) => {
    if (minutes === 0) return 'bg-gray-900 border border-gray-800' // empty
    if (minutes < 30) return 'bg-gray-700'
    if (minutes < 60) return 'bg-gray-500'
    if (minutes < 120) return 'bg-gray-300'
    return 'bg-white' // max
  }

  return (
    <div className="w-full overflow-x-auto pb-4 hide-scrollbar flex justify-center">
      <div className="grid grid-flow-col gap-1.5" style={{ gridTemplateRows: 'repeat(7, minmax(0, 1fr))' }}>
        {days.map((day, i) => {
          // Find if we have stat for this day
          const dayStat = stats.find(s => s.date === format(day, "yyyy-MM-dd"))
          const minutes = dayStat ? dayStat.total_focus_minutes : 0
          
          return (
            <div 
              key={i} 
              className={`w-3 h-3 rounded-sm ${getColor(minutes)} transition-colors duration-300 hover:ring-1 hover:ring-white`}
              title={`${format(day, 'MMM d, yyyy')}: ${minutes} min`}
            />
          )
        })}
      </div>
    </div>
  )
}

export default StatsGraph
