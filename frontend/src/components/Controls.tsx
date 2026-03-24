interface ControlsProps {
  status: 'idle' | 'running' | 'paused';
  toggleTimer: () => void;
  stopTimer: () => void;
  focusMinutes: number;
  setFocusMinutes: (val: number) => void;
  restMinutes: number;
  setRestMinutes: (val: number) => void;
  sessionName: string;
  setSessionName: (val: string) => void;
  canEdit: boolean;
}

function Controls({
  status, toggleTimer, stopTimer,
  focusMinutes, setFocusMinutes,
  restMinutes, setRestMinutes,
  sessionName, setSessionName,
  canEdit
}: ControlsProps) {
  
  return (
    <div className="flex flex-col items-center space-y-8 w-full">
      
      {/* Settings Row */}
      <div className={`flex flex-wrap items-center justify-center gap-4 sm:gap-8 transition-opacity duration-300 ${!canEdit ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
        <div className="flex flex-col items-center">
          <label className="text-xs uppercase tracking-widest text-gray-500 mb-2">Focus (min)</label>
          <input 
            type="number" 
            min="1"
            value={focusMinutes}
            onChange={(e) => setFocusMinutes(Number(e.target.value))}
            className="w-20 bg-transparent border-b border-gray-700 text-center text-xl pb-1 focus:outline-none focus:border-white transition-colors"
          />
        </div>

        <div className="flex flex-col items-center">
          <label className="text-xs uppercase tracking-widest text-gray-500 mb-2">Rest (min)</label>
          <input 
            type="number" 
            min="1"
            value={restMinutes}
            onChange={(e) => setRestMinutes(Number(e.target.value))}
            className="w-20 bg-transparent border-b border-gray-700 text-center text-xl pb-1 focus:outline-none focus:border-white transition-colors"
          />
        </div>
        
        <div className="flex flex-col items-start w-full sm:w-auto mt-4 sm:mt-0">
          <label className="text-xs uppercase tracking-widest text-gray-500 mb-2">Task Name</label>
          <input 
            type="text" 
            placeholder="What are you working on?"
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
            className="w-full sm:w-64 bg-transparent border-b border-gray-700 pb-1 text-lg focus:outline-none focus:border-white transition-colors"
          />
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex items-center space-x-6">
        <button 
          onClick={toggleTimer}
          className="px-8 py-3 rounded-full border border-white text-white font-medium hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-widest text-sm"
        >
          {status === 'running' ? 'Pause' : (status === 'paused' ? 'Resume' : 'Start')}
        </button>
        
        {status !== 'idle' && (
          <button 
            onClick={stopTimer}
            className="px-6 py-3 rounded-full text-gray-400 hover:text-white transition-colors duration-300 text-sm tracking-widest uppercase"
          >
            Stop
          </button>
        )}
      </div>

    </div>
  )
}

export default Controls
