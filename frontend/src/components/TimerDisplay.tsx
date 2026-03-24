import { format, addMonths, subMonths, startOfWeek, endOfWeek, eachDayOfInterval, formatISO, parseISO, isSameDay } from 'date-fns'

interface TimerDisplayProps {
  timeLeft: number;
  mode: 'focus' | 'rest';
  status: 'idle' | 'running' | 'paused';
}

function TimerDisplay({ timeLeft, mode, status }: TimerDisplayProps) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  // Turn red when under 10 seconds
  const isUrgent = timeLeft > 0 && timeLeft <= 10
  
  let textColorClass = "text-white"
  if (isUrgent) {
    textColorClass = "text-red-500"
  } else if (status === 'paused') {
    textColorClass = "text-gray-500"
  }

  return (
    <div className="relative group transition-transform duration-500 hover:scale-105">
      <div 
        className={`font-mono text-[8rem] leading-none sm:text-[12rem] font-bold tracking-tighter transition-colors duration-300 ${textColorClass}`}
      >
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </div>
    </div>
  )
}

export default TimerDisplay
