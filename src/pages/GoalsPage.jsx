import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Progress } from "../components/ui/progress"
import { Badge } from "../components/ui/badge"
import { ChevronLeft, Plus, Trophy } from "lucide-react"

export default function GoalsPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "My Goals - Pulse AI"
  }, [])
  const goals = [
    { 
      id: 1, 
      name: "Huawei Watch", 
      current: 300, 
      target: 1000,
      monthlyTarget: 100,
      daysLeft: 210
    },
    { 
      id: 2, 
      name: "Japan Vacation", 
      current: 500, 
      target: 2000,
      monthlyTarget: 125,
      daysLeft: 360
    },
    { 
      id: 3, 
      name: "New Car", 
      current: 5000, 
      target: 30000,
      monthlyTarget: 1000,
      daysLeft: 750
    },
  ]

  const achievements = [
    { name: "First Goal", icon: "🎯", achieved: true },
    { name: "RM 1,000", icon: "💰", achieved: true },
    { name: "30 Days", icon: "🔥", achieved: false },
  ]

  return (
    <div className="min-h-screen bg-background pb-6">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/premium-dashboard')}
              aria-label="Back to dashboard"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">My Goals</h1>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/create-goal')}
            aria-label="Create new goal"
          >
            <Plus className="w-5 h-5" />
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xl font-bold">{goals.length}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xl font-bold">RM {goals.reduce((sum, g) => sum + g.current, 0)}</p>
              <p className="text-xs text-muted-foreground">Saved</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 text-center">
              <p className="text-xl font-bold">65%</p>
              <p className="text-xs text-muted-foreground">On Track</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Goals List */}
        <div className="space-y-3">
          {goals.map((goal) => {
            const percentage = (goal.current / goal.target) * 100
            const remaining = goal.target - goal.current

            return (
              <Card key={goal.id} className="hover:bg-accent/50 transition-colors">
                <CardContent className="p-4">
                  {/* Goal Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{goal.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        RM {goal.current.toLocaleString()} of RM {goal.target.toLocaleString()}
                      </p>
                    </div>
                    <p className="text-2xl font-bold">{percentage.toFixed(0)}%</p>
                  </div>

                  {/* Progress Bar */}
                  <Progress value={percentage} className="h-2 mb-3" />

                  {/* Goal Details */}
                  <div className="grid grid-cols-2 gap-2">
                    <Card className="bg-muted">
                      <CardContent className="p-2">
                        <p className="text-xs text-muted-foreground">Remaining</p>
                        <p className="font-semibold text-sm">RM {remaining.toLocaleString()}</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted">
                      <CardContent className="p-2">
                        <p className="text-xs text-muted-foreground">Monthly</p>
                        <p className="font-semibold text-sm">RM {goal.monthlyTarget}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* AI Insight */}
                  {goal.id === 1 && (
                    <Card className="mt-3 bg-primary/5 border-primary/20">
                      <CardContent className="p-2">
                        <p className="text-xs">
                          <span className="font-semibold">AI Tip:</span> Reduce dining by RM 50 to reach your goal 2 weeks earlier
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Achievements Section */}
        <div>
          <h3 className="text-sm font-semibold mb-3 flex items-center">
            <Trophy className="w-4 h-4 mr-2" />
            Achievements
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {achievements.map((achievement, idx) => (
              <Card 
                key={idx}
                className={achievement.achieved ? 'bg-primary/5 border-primary/20' : 'opacity-50'}
              >
                <CardContent className="p-3 text-center">
                  <div className="text-2xl mb-1">{achievement.icon}</div>
                  <p className="text-xs font-medium">{achievement.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Create Goal CTA */}
        <Card>
          <CardContent className="p-4 text-center">
            <h4 className="font-semibold text-sm mb-2">Start a New Goal</h4>
            <p className="text-xs text-muted-foreground mb-3">
              Set a savings target and let AI help you achieve it
            </p>
            <Button 
              className="w-full"
              onClick={() => navigate('/create-goal')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Goal
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
