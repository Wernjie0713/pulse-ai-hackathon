import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { AlertTriangle } from "lucide-react"

export default function WatchAlertPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "Watch Alert - Pulse AI"
  }, [])

  const handleApprove = () => {
    alert('Purchase approved. Goal timeline adjusted.')
    navigate('/premium-dashboard')
  }

  const handleReconsider = () => {
    alert('Smart choice! Your goal stays on track.')
    navigate('/premium-dashboard')
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* Watch Screen Simulation */}
      <div className="w-full max-w-[280px] aspect-square bg-slate-900 rounded-full shadow-2xl p-6 flex items-center justify-center border-[12px] border-slate-800 overflow-hidden">
        <div className="w-full h-full flex flex-col items-center justify-center text-center space-y-2.5 px-4">
          {/* Alert Icon */}
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center animate-pulse">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>

          {/* Alert Title */}
          <div className="space-y-0.5">
            <h2 className="text-white font-semibold text-sm">Pulse AI Alert</h2>
            <p className="text-red-400 text-[10px] font-medium">Budget Impact Warning</p>
          </div>

          {/* Alert Message */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-2 border border-white/20">
            <p className="text-white text-[11px] leading-snug">
              This <span className="font-bold text-red-400">RM 150</span> purchase will <span className="font-bold">PAUSE</span> your Watch Goal
            </p>
          </div>

          {/* Action Buttons */}
          <div className="w-full space-y-1.5 pt-1">
            <Button 
              className="w-full bg-red-600 hover:bg-red-700 text-white text-[10px] h-8 rounded-full"
              onClick={handleApprove}
            >
              Approve Anyway
            </Button>
            <Button 
              variant="outline"
              className="w-full bg-slate-700 hover:bg-slate-600 text-white border-slate-600 text-[10px] h-8 rounded-full"
              onClick={handleReconsider}
            >
              Reconsider
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
