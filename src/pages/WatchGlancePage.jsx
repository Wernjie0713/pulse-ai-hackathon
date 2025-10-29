import { useEffect } from "react"
import { Progress } from "../components/ui/progress"
import { Wallet, TrendingUp } from "lucide-react"

export default function WatchGlancePage() {
  useEffect(() => {
    document.title = "Watch Glance - Pulse AI"
  }, [])
  const pulseScore = 85
  const watchGoalProgress = 30
  const todaySpending = 45.60
  const budgetRemaining = 354.40

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Watch Screen Simulation */}
      <div className="w-full max-w-[280px] aspect-square bg-slate-900 rounded-full shadow-2xl p-5 flex items-center justify-center border-[12px] border-slate-800 overflow-hidden">
        <div className="w-full h-full flex flex-col items-center justify-center space-y-2 px-3">
          
          {/* Pulse Score */}
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 mb-1">
              <Wallet className="w-3 h-3 text-white" />
              <p className="text-white/60 text-[10px] font-medium tracking-wide">FINANCE SCORE</p>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="text-4xl font-bold text-white">
                {pulseScore}
              </div>
              <TrendingUp className="w-4 h-4 text-green-400 absolute -right-5" />
            </div>
            <p className="text-green-400 text-[10px] font-semibold mt-0.5">Good Standing</p>
          </div>

          {/* Divider */}
          <div className="w-2/3 h-px bg-white/10 my-1"></div>

          {/* Main Goal Progress */}
          <div className="w-full space-y-1.5 px-2">
            <div className="flex items-center justify-between">
              <p className="text-white/60 text-[10px]">Watch Goal</p>
              <p className="text-white text-[10px] font-bold">{watchGoalProgress}%</p>
            </div>
            
            {/* Circular Progress */}
            <div className="relative w-24 h-24 mx-auto my-1">
              <svg className="transform -rotate-90 w-24 h-24">
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="44"
                  stroke="white"
                  strokeWidth="5"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 44}`}
                  strokeDashoffset={`${2 * Math.PI * 44 * (1 - watchGoalProgress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <p className="text-white text-lg font-bold">{watchGoalProgress}%</p>
                <p className="text-white/40 text-[9px]">Complete</p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="w-full grid grid-cols-2 gap-1.5 px-1">
            <div className="bg-white/5 rounded-md p-1.5 border border-white/10">
              <p className="text-white/50 text-[9px]">Today</p>
              <p className="text-white text-[10px] font-semibold">RM {todaySpending}</p>
            </div>
            <div className="bg-white/5 rounded-md p-1.5 border border-white/10">
              <p className="text-white/50 text-[9px]">Left</p>
              <p className="text-green-400 text-[10px] font-semibold">RM {budgetRemaining}</p>
            </div>
          </div>

          {/* Time Display */}
          <p className="text-white/30 text-[9px] font-medium mt-1">
            {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    </div>
  )
}
