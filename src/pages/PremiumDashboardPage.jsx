import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { Avatar, AvatarFallback } from "../components/ui/avatar"
import { Home, Receipt, Target, Plus, ChevronLeft, ChevronRight, Lightbulb, AlertCircle, Camera, Edit3, UtensilsCrossed, Car, ShoppingBag } from "lucide-react"

export default function PremiumDashboardPage() {
  const navigate = useNavigate()
  const [showFABMenu, setShowFABMenu] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    document.title = "Premium Dashboard - Pulse AI"
  }, [])

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const goals = [
    { 
      id: 1, 
      name: "Huawei Watch", 
      current: 300, 
      target: 1000,
    },
    { 
      id: 2, 
      name: "Japan Vacation", 
      current: 500, 
      target: 2000,
    },
  ]

  const transactions = [
    { id: 1, merchant: "Mamak Store", category: "Food", amount: -15, time: "Today, 1:05 PM", icon: UtensilsCrossed },
    { id: 2, merchant: "Grab", category: "Transport", amount: -12.50, time: "Today, 9:30 AM", icon: Car },
    { id: 3, merchant: "7-Eleven", category: "Food", amount: -8.90, time: "Yesterday, 8:15 PM", icon: UtensilsCrossed },
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Premium Header */}
      <div className="border-b bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10 bg-primary">
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">JD</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center space-x-2">
                <p className="text-sm text-muted-foreground">Welcome back</p>
                <Badge variant="secondary" className="text-xs">PRO</Badge>
              </div>
              <h2 className="text-lg font-semibold">John Doe</h2>
            </div>
          </div>
        </div>

        {/* Month Selector */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={handlePrevMonth} aria-label="Previous month">
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <h3 className="text-sm font-medium">{monthYear}</h3>
          <Button variant="ghost" size="icon" onClick={handleNextMonth} aria-label="Next month">
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* AI Co-Pilot Insight Card */}
        <Card className="border-l-4 border-l-primary">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-semibold text-sm">AI Insight</h4>
                  <Badge variant="secondary" className="text-xs">NEW</Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  You're trending 20% over budget in 'Dining'. This will add 2 weeks to your 'Watch Goal'. Try packing lunch tomorrow?
                </p>
                <div className="flex items-center space-x-2 text-xs">
                  <AlertCircle className="w-3 h-3 text-destructive" />
                  <span className="text-muted-foreground">Impact: High</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Goals Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold">My Goals</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => navigate('/goals')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {goals.map((goal) => {
              const percentage = (goal.current / goal.target) * 100
              const remaining = goal.target - goal.current

              return (
                <Card 
                  key={goal.id}
                  className="cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => navigate('/goals')}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-sm">{goal.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          RM {goal.current} of RM {goal.target}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{percentage.toFixed(0)}%</p>
                      </div>
                    </div>

                    <Progress value={percentage} className="h-2 mb-2" />

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">RM {remaining} to go</span>
                      <Badge variant="secondary" className="text-xs">
                        {Math.ceil(remaining / 100)} months
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <h3 className="text-base font-semibold mb-4">Recent Transactions</h3>
          <div className="space-y-2">
            {transactions.map((tx) => {
              const IconComponent = tx.icon
              return (
                <Card key={tx.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-md border bg-muted flex items-center justify-center">
                          <IconComponent className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{tx.merchant}</p>
                          <p className="text-xs text-muted-foreground">{tx.time}</p>
                        </div>
                      </div>
                      <p className="font-semibold text-sm">
                        -RM {Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t px-6 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Button variant="ghost" size="sm" className="flex flex-col items-center h-auto py-2">
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Dashboard</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center h-auto py-2"
            onClick={() => navigate('/transactions')}
          >
            <Receipt className="w-5 h-5 mb-1" />
            <span className="text-xs">Transactions</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className="flex flex-col items-center h-auto py-2"
            onClick={() => navigate('/goals')}
          >
            <Target className="w-5 h-5 mb-1" />
            <span className="text-xs">Goals</span>
          </Button>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-20 right-6 flex flex-col items-end space-y-2">
        {showFABMenu && (
          <>
            <Button 
              variant="outline"
              size="sm"
              className="shadow-lg"
              onClick={() => navigate('/scan-receipt')}
            >
              <Camera className="w-4 h-4 mr-2" />
              Scan Receipt
            </Button>
            <Button 
              variant="outline"
              size="sm"
              className="shadow-lg"
              onClick={() => navigate('/manual-entry')}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Manual Entry
            </Button>
          </>
        )}
        <Button 
          size="icon"
          className={`rounded-full shadow-lg transition-transform ${showFABMenu ? 'rotate-45' : ''}`}
          onClick={() => setShowFABMenu(!showFABMenu)}
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>
    </div>
  )
}
