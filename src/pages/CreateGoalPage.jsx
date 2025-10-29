import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { ChevronLeft, Mic, CheckCircle, Sparkles } from "lucide-react"

export default function CreateGoalPage() {
  const navigate = useNavigate()
  const [isListening, setIsListening] = useState(false)
  const [goalData, setGoalData] = useState({
    name: "",
    amount: "",
    targetDate: ""
  })
  const [voiceComplete, setVoiceComplete] = useState(false)

  useEffect(() => {
    document.title = "Create Goal - Pulse AI"
  }, [])

  const handleVoiceInput = () => {
    setIsListening(true)
    
    // Simulate voice recognition
    setTimeout(() => {
      setGoalData({
        name: "Trip to Japan",
        amount: "2000",
        targetDate: "2026-06"
      })
      setIsListening(false)
      setVoiceComplete(true)
    }, 3000)
  }

  const handleCreate = () => {
    if (goalData.name && goalData.amount && goalData.targetDate) {
      alert(`Goal created!\n\n"${goalData.name}"\nTarget: RM ${goalData.amount}\nYou need to save RM ${Math.round(parseFloat(goalData.amount) / 12)}/month`)
      navigate('/goals')
    } else {
      alert('Please fill in all fields')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/goals')}
              aria-label="Back to goals"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">Create Goal</h1>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-1">Let AI help you plan</p>
      </div>

      <div className="p-6 space-y-6 pb-24">
        {/* Voice Input Card */}
        <Card className="border-primary/20 bg-primary/5">
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Sparkles className="w-4 h-4" />
              <h3 className="font-semibold text-sm">Try Voice Assistant</h3>
            </div>
            
            <p className="text-xs text-center text-muted-foreground">
              Say: "I want to save 2,000 ringgit for a trip to Japan by next June"
            </p>

            {/* Voice Button */}
            <div className="flex justify-center py-4">
              <button
                onClick={handleVoiceInput}
                disabled={isListening}
                className={`w-20 h-20 rounded-full transition-all ${
                  isListening 
                    ? 'bg-primary/80 scale-110 animate-pulse' 
                    : 'bg-primary hover:bg-primary/90'
                }`}
              >
                <Mic className="w-8 h-8 text-primary-foreground mx-auto" />
              </button>
            </div>

            {isListening && (
              <div className="text-center animate-pulse">
                <p className="text-sm font-semibold">Listening...</p>
                <p className="text-xs text-muted-foreground">Speak now</p>
              </div>
            )}

            {voiceComplete && !isListening && (
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 text-primary">
                  <CheckCircle className="w-4 h-4" />
                  <p className="text-sm font-semibold">Got it!</p>
                </div>
                <p className="text-xs text-muted-foreground">Fields auto-filled below</p>
              </div>
            )}
          </div>
        </Card>

        {/* Divider */}
        <div className="flex items-center space-x-3">
          <div className="flex-1 h-px bg-border"></div>
          <span className="text-xs text-muted-foreground">or enter manually</span>
          <div className="flex-1 h-px bg-border"></div>
        </div>

        {/* Manual Input Form */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">What are you saving for?</label>
            <Input
              type="text"
              placeholder="e.g., New car, Vacation, House deposit"
              value={goalData.name}
              onChange={(e) => setGoalData({...goalData, name: e.target.value})}
              className={voiceComplete ? "border-primary" : ""}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">How much?</label>
            <div className="flex items-center space-x-2">
              <span className="text-lg font-semibold text-muted-foreground">RM</span>
              <Input
                type="number"
                placeholder="0.00"
                value={goalData.amount}
                onChange={(e) => setGoalData({...goalData, amount: e.target.value})}
                className={`flex-1 ${voiceComplete ? "border-primary" : ""}`}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Target date</label>
            <Input
              type="month"
              value={goalData.targetDate}
              onChange={(e) => setGoalData({...goalData, targetDate: e.target.value})}
              className={voiceComplete ? "border-primary" : ""}
            />
          </div>
        </div>

        {/* AI Calculation Preview */}
        {goalData.amount && goalData.targetDate && (
          <Card className="bg-muted">
            <div className="p-4">
              <h4 className="font-semibold text-sm mb-3">AI Calculation</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly savings:</span>
                  <span className="font-semibold">RM {Math.round(parseFloat(goalData.amount) / 12)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Time to goal:</span>
                  <span className="font-semibold">~12 months</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Success rate:</span>
                  <Badge className="bg-primary">High (85%)</Badge>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-4">
        <div className="max-w-md mx-auto">
          <Button 
            className="w-full"
            onClick={handleCreate}
            disabled={!goalData.name || !goalData.amount || !goalData.targetDate}
          >
            Start Goal
          </Button>
        </div>
      </div>
    </div>
  )
}
