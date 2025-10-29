import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card } from "../components/ui/card"
import { X, UtensilsCrossed, Car, ShoppingBag, Zap, Home as HomeIcon, GraduationCap, Heart, Smartphone } from "lucide-react"

export default function ManualEntryPage() {
  const navigate = useNavigate()
  const [amount, setAmount] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [merchant, setMerchant] = useState("")
  const [notes, setNotes] = useState("")

  useEffect(() => {
    document.title = "Add Transaction - Pulse AI"
  }, [])

  const categories = [
    { id: "food", name: "Food", icon: UtensilsCrossed },
    { id: "transport", name: "Transport", icon: Car },
    { id: "shopping", name: "Shopping", icon: ShoppingBag },
    { id: "bills", name: "Bills", icon: Zap },
    { id: "housing", name: "Housing", icon: HomeIcon },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "health", name: "Health", icon: Heart },
    { id: "tech", name: "Tech", icon: Smartphone },
  ]

  const handleSave = () => {
    if (amount && selectedCategory) {
      alert(`Transaction saved!\nAmount: RM ${amount}\nCategory: ${selectedCategory}\nMerchant: ${merchant || 'N/A'}`)
      navigate('/dashboard')
    } else {
      alert('Please enter an amount and select a category')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold">Add Transaction</h1>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => navigate('/dashboard')}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Amount Input */}
        <Card className="p-6">
          <label className="text-sm font-medium mb-2 block">Amount</label>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-semibold text-muted-foreground">RM</span>
            <Input
              type="number"
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-3xl font-bold border-none p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
        </Card>

        {/* Category Selection */}
        <div>
          <label className="text-sm font-medium mb-3 block">Category</label>
          <div className="grid grid-cols-4 gap-2">
            {categories.map((cat) => {
              const IconComponent = cat.icon
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex flex-col items-center space-y-2 p-3 rounded-lg border transition-colors ${
                    isSelected 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-card hover:bg-accent border-border'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  <span className="text-xs font-medium text-center">{cat.name}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Optional Fields */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Date</label>
            <Input 
              type="date" 
              defaultValue={new Date().toISOString().split('T')[0]}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Merchant (Optional)</label>
            <Input 
              type="text"
              placeholder="e.g., Starbucks"
              value={merchant}
              onChange={(e) => setMerchant(e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Notes (Optional)</label>
            <Input 
              type="text"
              placeholder="Add a note..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        {/* Save Button */}
        <Button 
          className="w-full"
          onClick={handleSave}
        >
          Save Transaction
        </Button>
      </div>
    </div>
  )
}
