import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Progress } from "../components/ui/progress"
import { Badge } from "../components/ui/badge"
import { TrendingUp, TrendingDown, DollarSign, Target, Award, Users, Wallet } from "lucide-react"

export default function TVDashboardPage() {
  useEffect(() => {
    document.title = "TV Dashboard - Pulse AI"
  }, [])
  const householdScore = "B+"
  const monthlyIncome = 8500
  const monthlySpent = 4250
  const savingsRate = 50

  const familyGoals = [
    { name: "Home Renovation", icon: "🏡", progress: 60, amount: 30000, saved: 18000 },
    { name: "New Car Fund", icon: "🚗", progress: 25, amount: 50000, saved: 12500 },
    { name: "Family Vacation", icon: "✈️", progress: 85, amount: 5000, saved: 4250 },
  ]

  const categories = [
    { name: "Food", amount: 1200, change: -5 },
    { name: "Transport", amount: 800, change: +2 },
    { name: "Bills", amount: 1500, change: 0 },
    { name: "Shopping", amount: 750, change: +15 },
  ]

  const members = [
    { name: "John", spending: 1500, status: "on-track" },
    { name: "Mary", spending: 1200, status: "on-track" },
    { name: "Kids", spending: 800, status: "warning" },
  ]

  return (
    <div className="min-h-screen bg-background p-8">
      {/* Header */}
      <div className="mb-8 border-b pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight mb-1">Family Financial Dashboard</h1>
              <p className="text-sm text-muted-foreground">October 2025 • Updated 2 mins ago</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Household Pulse Score</p>
            <div className="text-5xl font-bold">
              {householdScore}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Column 1: Status & Cash Flow */}
        <div className="space-y-6">
          {/* Cash Flow Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-base">
                <DollarSign className="w-5 h-5" />
                <span>Monthly Cash Flow</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Income</span>
                  <span className="text-xl font-bold">RM {monthlyIncome.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Spent</span>
                  <span className="text-xl font-bold">RM {monthlySpent.toLocaleString()}</span>
                </div>
                <div className="h-px bg-border my-3"></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Remaining</span>
                  <span className="text-2xl font-bold">RM {(monthlyIncome - monthlySpent).toLocaleString()}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Savings Rate</span>
                  <span className="text-base font-semibold">{savingsRate}%</span>
                </div>
                <Progress value={savingsRate} className="h-3" />
              </div>
            </CardContent>
          </Card>

          {/* Family Members */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-base">
                <Users className="w-5 h-5" />
                <span>Family Members</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {members.map((member, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                      {member.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">RM {member.spending}</p>
                    </div>
                  </div>
                  <Badge variant={member.status === 'on-track' ? 'default' : 'destructive'}>
                    {member.status === 'on-track' ? '✓' : '⚠'}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Column 2: Spending Breakdown */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-base">
                <Award className="w-5 h-5" />
                <span>Monthly Spending</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {categories.map((cat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-sm">{cat.name}</span>
                      {cat.change !== 0 && (
                        <div className={`flex items-center space-x-1 text-xs ${cat.change > 0 ? 'text-destructive' : 'text-green-600'}`}>
                          {cat.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          <span>{Math.abs(cat.change)}%</span>
                        </div>
                      )}
                    </div>
                    <span className="text-base font-bold">RM {cat.amount}</span>
                  </div>
                  <div className="relative">
                    <Progress value={(cat.amount / 1500) * 100} className="h-6" />
                    <div className="absolute inset-0 flex items-center justify-end pr-2">
                      <span className="text-xs font-semibold">
                        {((cat.amount / monthlySpent) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  💡
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">AI Family Insight</h4>
                  <p className="text-xs text-muted-foreground">
                    Shopping spending is up 15% this month. Consider reviewing discretionary purchases to maintain your 'Home Renovation' timeline.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Column 3: Family Goals */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-base">
                <Target className="w-5 h-5" />
                <span>Family Goals</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {familyGoals.map((goal, idx) => (
                <div key={idx} className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-base mb-1">{goal.icon} {goal.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        RM {goal.saved.toLocaleString()} / RM {goal.amount.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">
                        {goal.progress}%
                      </p>
                    </div>
                  </div>
                  
                  <Progress value={goal.progress} className="h-3" />
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">RM {(goal.amount - goal.saved).toLocaleString()} remaining</span>
                    {goal.progress >= 80 ? (
                      <Badge>Almost there!</Badge>
                    ) : goal.progress >= 50 ? (
                      <Badge variant="secondary">On track</Badge>
                    ) : (
                      <Badge variant="outline">In progress</Badge>
                    )}
                  </div>

                  {idx < familyGoals.length - 1 && (
                    <div className="h-px bg-border mt-4"></div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-muted-foreground text-sm border-t pt-6">
        <p>Powered by Pulse AI • Huawei Vision Dashboard</p>
      </div>
    </div>
  )
}
