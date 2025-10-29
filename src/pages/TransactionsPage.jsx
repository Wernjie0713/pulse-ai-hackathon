import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { ChevronLeft, Home, Receipt, Target, UtensilsCrossed, Car, ShoppingBag, Zap, Smartphone, Home as HomeIcon, GraduationCap, Heart, Filter } from "lucide-react"

export default function TransactionsPage() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    document.title = "Transactions - Pulse AI"
  }, [])

  const transactions = [
    { id: 1, merchant: "Mamak Store", category: "Food", amount: -15, time: "Today, 1:05 PM", icon: UtensilsCrossed, type: "expense" },
    { id: 2, merchant: "Grab", category: "Transport", amount: -12.50, time: "Today, 9:30 AM", icon: Car, type: "expense" },
    { id: 3, merchant: "Salary Deposit", category: "Income", amount: 5000, time: "Today, 8:00 AM", icon: null, type: "income" },
    { id: 4, merchant: "7-Eleven", category: "Food", amount: -8.90, time: "Yesterday, 8:15 PM", icon: UtensilsCrossed, type: "expense" },
    { id: 5, merchant: "Shopee", category: "Shopping", amount: -99.00, time: "Yesterday, 3:20 PM", icon: ShoppingBag, type: "expense" },
    { id: 6, merchant: "TNB", category: "Bills", amount: -150.00, time: "2 days ago", icon: Zap, type: "expense" },
    { id: 7, merchant: "Petronas", category: "Transport", amount: -45.00, time: "2 days ago", icon: Car, type: "expense" },
    { id: 8, merchant: "Apple Store", category: "Tech", amount: -299.00, time: "3 days ago", icon: Smartphone, type: "expense" },
    { id: 9, merchant: "Rent Payment", category: "Housing", amount: -1200.00, time: "5 days ago", icon: HomeIcon, type: "expense" },
    { id: 10, merchant: "Freelance Work", category: "Income", amount: 800, time: "5 days ago", icon: null, type: "income" },
    { id: 11, merchant: "Starbucks", category: "Food", amount: -18.50, time: "6 days ago", icon: UtensilsCrossed, type: "expense" },
    { id: 12, merchant: "University Fee", category: "Education", amount: -500.00, time: "1 week ago", icon: GraduationCap, type: "expense" },
    { id: 13, merchant: "Clinic", category: "Health", amount: -65.00, time: "1 week ago", icon: Heart, type: "expense" },
    { id: 14, merchant: "KFC", category: "Food", amount: -32.00, time: "1 week ago", icon: UtensilsCrossed, type: "expense" },
    { id: 15, merchant: "Lazada", category: "Shopping", amount: -145.00, time: "2 weeks ago", icon: ShoppingBag, type: "expense" },
  ]

  const filteredTransactions = filter === "all" 
    ? transactions 
    : transactions.filter(tx => tx.type === filter)

  const totalExpense = transactions.filter(tx => tx.type === "expense").reduce((sum, tx) => sum + Math.abs(tx.amount), 0)
  const totalIncome = transactions.filter(tx => tx.type === "income").reduce((sum, tx) => sum + tx.amount, 0)

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="border-b bg-card p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/dashboard')}
              aria-label="Back to dashboard"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-lg font-semibold">All Transactions</h1>
          </div>
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-muted">
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground mb-1">Total Expense</p>
              <p className="text-lg font-bold text-destructive">-RM {totalExpense.toFixed(2)}</p>
            </CardContent>
          </Card>
          <Card className="bg-muted">
            <CardContent className="p-3">
              <p className="text-xs text-muted-foreground mb-1">Total Income</p>
              <p className="text-lg font-bold text-green-600">+RM {totalIncome.toFixed(2)}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Filter Tabs */}
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList className="w-full">
            <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
            <TabsTrigger value="expense" className="flex-1">Expenses</TabsTrigger>
            <TabsTrigger value="income" className="flex-1">Income</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="space-y-2 mt-4">
            {filteredTransactions.map((tx) => {
              const IconComponent = tx.icon
              return (
                <Card key={tx.id} className="hover:bg-accent/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-md border bg-muted flex items-center justify-center">
                          {IconComponent ? (
                            <IconComponent className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <span className="text-lg">💰</span>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{tx.merchant}</p>
                          <div className="flex items-center space-x-2">
                            <p className="text-xs text-muted-foreground">{tx.time}</p>
                            <Badge variant="outline" className="text-xs">
                              {tx.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <p className={`font-semibold text-sm ${tx.type === 'income' ? 'text-green-600' : 'text-destructive'}`}>
                        {tx.type === 'income' ? '+' : '-'}RM {Math.abs(tx.amount).toFixed(2)}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <Receipt className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No transactions found</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t px-6 py-3">
        <div className="flex items-center justify-around max-w-md mx-auto">
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center h-auto py-2"
            onClick={() => navigate('/dashboard')}
          >
            <Home className="w-5 h-5 mb-1" />
            <span className="text-xs">Dashboard</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex flex-col items-center h-auto py-2">
            <Receipt className="w-5 h-5 mb-1" />
            <span className="text-xs font-medium">Transactions</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex flex-col items-center h-auto py-2"
            onClick={() => navigate('/premium')}
          >
            <Target className="w-5 h-5 mb-1" />
            <span className="text-xs">Goals</span>
          </Button>
        </div>
      </div>
    </div>
  )
}

