import { useState, useEffect, useRef } from 'react'
import TimerDisplay from './components/TimerDisplay'
import Controls from './components/Controls'
import StatsGraph from './components/StatsGraph'

export type TimerMode = 'focus' | 'rest'
export type TimerStatus = 'idle' | 'running' | 'paused'

function App() {
  const [mode, setMode] = useState<TimerMode>('focus')
  const [status, setStatus] = useState<TimerStatus>('idle')
  
  // Settings (in minutes)
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [restMinutes, setRestMinutes] = useState(5)
  
  // Current time left in seconds
  const [timeLeft, setTimeLeft] = useState(focusMinutes * 60)
  
  // Optional session name
  const [sessionName, setSessionName] = useState('')
  
  // Ref for the interval
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    // Reset timer when settings change and we are idle
    if (status === 'idle') {
      setTimeLeft(mode === 'focus' ? focusMinutes * 60 : restMinutes * 60)
    }
  }, [focusMinutes, restMinutes, mode, status])

  useEffect(() => {
    if (status === 'running') {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else if (timerRef.current) {
      clearInterval(timerRef.current)
    }
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [status, mode])

  const handleTimerComplete = () => {
    // Stop the timer
    setStatus('idle')
    
    // Save session if we just finished a focus session
    if (mode === 'focus') {
      saveSession(true)
      // Switch to rest mode
      setMode('rest')
      setTimeLeft(restMinutes * 60)
    } else {
      // Finished resting, go back to focus
      setMode('focus')
      setTimeLeft(focusMinutes * 60)
    }
  }

  const saveSession = async (completed: boolean) => {
    // Only save if it was a focus session
    if (mode === 'rest') return
    
    const focusSeconds = focusMinutes * 60 - timeLeft
    if (focusSeconds < 10 && !completed) return // Don't save tiny interrupted sessions
    
    try {
      await fetch('http://127.0.0.1:8000/api/sessions/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: sessionName || undefined,
          focus_duration_seconds: completed ? focusMinutes * 60 : focusSeconds,
          rest_duration_seconds: restMinutes * 60,
          completed: completed,
        })
      })
      // We will trigger a stats refresh via an event or prop drill
      window.dispatchEvent(new Event('sessionSaved'))
    } catch (err) {
      console.error("Failed to save session", err)
    }
  }

  const toggleTimer = () => {
    if (status === 'running') setStatus('paused')
    else setStatus('running')
  }

  const stopTimer = () => {
    if (status !== 'idle' && mode === 'focus') {
      // Break the sequence
      saveSession(false)
    }
    setStatus('idle')
    setTimeLeft(mode === 'focus' ? focusMinutes * 60 : restMinutes * 60)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 sm:p-12">
      <div className="w-full max-w-2xl flex flex-col items-center space-y-12">
        
        {/* Header / Mode toggle */}
        <div className="flex space-x-4 text-sm font-medium tracking-widest uppercase text-gray-400">
          <button 
            className={`pb-1 border-b-2 transition-colors duration-300 ${mode === 'focus' ? 'border-white text-white' : 'border-transparent hover:text-gray-200'}`}
            onClick={() => { if(status === 'idle') setMode('focus') }}
          >
            Deep Work
          </button>
          <button 
            className={`pb-1 border-b-2 transition-colors duration-300 ${mode === 'rest' ? 'border-white text-white' : 'border-transparent hover:text-gray-200'}`}
            onClick={() => { if(status === 'idle') setMode('rest') }}
          >
            Rest
          </button>
        </div>

        <TimerDisplay 
          timeLeft={timeLeft} 
          mode={mode} 
          status={status} 
        />

        <Controls 
          status={status}
          toggleTimer={toggleTimer}
          stopTimer={stopTimer}
          focusMinutes={focusMinutes}
          setFocusMinutes={setFocusMinutes}
          restMinutes={restMinutes}
          setRestMinutes={setRestMinutes}
          sessionName={sessionName}
          setSessionName={setSessionName}
          canEdit={status === 'idle'}
        />

        <div className="w-full pt-12 border-t border-gray-800">
          <h3 className="text-gray-400 text-sm font-medium tracking-wide uppercase mb-6 text-center">Progress</h3>
          <StatsGraph />
        </div>
      </div>
    </div>
  )
}

export default App
