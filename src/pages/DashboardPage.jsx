import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Avatar, AvatarFallback } from "../components/ui/avatar"
import { Home, Receipt, Target, Plus, ChevronLeft, ChevronRight, Camera, Edit3, UtensilsCrossed, Car, ShoppingBag, Zap, Lock } from "lucide-react"

export default function DashboardPage() {
  const navigate = useNavigate()
  const [showFABMenu, setShowFABMenu] = useState(false)
  const [currentDate, setCurrentDate] = useState(new Date())

  useEffect(() => {
    document.title = "Dashboard - Pulse AI"
  }, [])

  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const categories = [
    { name: "Food", amount: 400, icon: UtensilsCrossed },
    { name: "Transport", amount: 200, icon: Car },
    { name: "Shopping", amount: 350, icon: ShoppingBag },
    { name: "Bills", amount: 300, icon: Zap },
  ]

  const transactions = [
    { id: 1, merchant: "Mamak Store", category: "Food", amount: -15, time: "Today, 1:05 PM", icon: UtensilsCrossed },
    { id: 2, merchant: "Grab", category: "Transport", amount: -12.50, time: "Today, 9:30 AM", icon: Car },
    { id: 3, merchant: "7-Eleven", category: "Food", amount: -8.90, time: "Yesterday, 8:15 PM", icon: UtensilsCrossed },
    { id: 4, merchant: "Shopee", category: "Shopping", amount: -99.00, time: "Yesterday, 3:20 PM", icon: ShoppingBag },
    { id: 5, merchant: "TNB", category: "Bills", amount: -150.00, time: "2 days ago", icon: Zap },
  ]

  const totalSpending = categories.reduce((sum, cat) => sum + cat.amount, 0)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="border-b bg-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar className="w-10 h-10 bg-primary">
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">JD</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-muted-foreground">Welcome back</p>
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
        {/* Spending Overview Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">This Month's Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <p className="text-3xl font-bold">RM {totalSpending.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground mt-1">Total expenses</p>
            </div>

            {/* Category Breakdown */}
            <div className="space-y-4">
              {categories.map((cat, idx) => {
                const IconComponent = cat.icon
                const percentage = (cat.amount / totalSpending) * 100
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 rounded-md border bg-muted flex items-center justify-center">
                          <IconComponent className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <span className="font-semibold">RM {cat.amount}</span>
                    </div>
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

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
            onClick={() => navigate('/premium')}
          >
            <div className="relative">
              <Target className="w-5 h-5 mb-1" />
              <Lock className="w-3 h-3 absolute -top-1 -right-1" />
            </div>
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
