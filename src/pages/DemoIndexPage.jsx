import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { Wallet, Smartphone, Watch, Tv } from "lucide-react"

export default function DemoIndexPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "Demo Index - Pulse AI"
  }, [])
  const routes = {
    freemium: [
      { path: "/", name: "Welcome / Login", desc: "Huawei ID sign-in" },
      { path: "/dashboard", name: "Free Dashboard", desc: "Expense tracking" },
      { path: "/manual-entry", name: "Manual Entry", desc: "Quick expense logging" },
      { path: "/scan-receipt", name: "Scan Receipt", desc: "OCR scanning" },
      { path: "/transactions", name: "Transactions List", desc: "Full transaction history" },
    ],
    premium: [
      { path: "/premium", name: "Upgrade Page", desc: "Premium features" },
      { path: "/premium-dashboard", name: "Premium Dashboard", desc: "AI insights & goals" },
      { path: "/goals", name: "Goals Hub", desc: "Savings goals" },
      { path: "/create-goal", name: "Create Goal", desc: "Voice assistant" },
    ],
    watch: [
      { path: "/watch-alert", name: "Watch Alert", desc: "Spending intervention" },
      { path: "/watch-glance", name: "Watch Glance", desc: "Quick overview" },
    ],
    tv: [
      { path: "/tv-dashboard", name: "TV Dashboard", desc: "Family dashboard" },
    ]
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary rounded-lg flex items-center justify-center">
              <Wallet className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground" strokeWidth={2} />
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Pulse AI</h1>
          </div>
          <p className="text-base md:text-lg text-muted-foreground mb-2">Hackathon Prototype Demo</p>
          <Badge variant="secondary" className="text-xs md:text-sm">
            Click any screen to view
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {/* Freemium Section */}
          <Card>
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center space-x-2 text-base">
                <Smartphone className="w-5 h-5" />
                <span>Freemium Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              {routes.freemium.map((route, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full h-auto p-3 justify-start hover:bg-accent"
                  onClick={() => navigate(route.path)}
                >
                  <div className="text-left">
                    <p className="font-semibold text-sm">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.desc}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Premium Section */}
          <Card>
            <CardHeader className="bg-primary text-primary-foreground">
              <CardTitle className="flex items-center space-x-2 text-base">
                <Badge variant="secondary" className="mr-1">PRO</Badge>
                <span>Premium Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              {routes.premium.map((route, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full h-auto p-3 justify-start hover:bg-accent"
                  onClick={() => navigate(route.path)}
                >
                  <div className="text-left">
                    <p className="font-semibold text-sm">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.desc}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Watch UI Section */}
          <Card>
            <CardHeader className="bg-muted">
              <CardTitle className="flex items-center space-x-2 text-base">
                <Watch className="w-5 h-5" />
                <span>Huawei Watch UI</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              {routes.watch.map((route, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full h-auto p-3 justify-start hover:bg-accent"
                  onClick={() => navigate(route.path)}
                >
                  <div className="text-left">
                    <p className="font-semibold text-sm">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.desc}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* TV Dashboard Section */}
          <Card>
            <CardHeader className="bg-muted">
              <CardTitle className="flex items-center space-x-2 text-base">
                <Tv className="w-5 h-5" />
                <span>Huawei Vision TV</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              {routes.tv.map((route, idx) => (
                <Button
                  key={idx}
                  variant="outline"
                  className="w-full h-auto p-3 justify-start hover:bg-accent"
                  onClick={() => navigate(route.path)}
                >
                  <div className="text-left">
                    <p className="font-semibold text-sm">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.desc}</p>
                  </div>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 md:mt-12">
          <p className="text-xs md:text-sm text-muted-foreground mb-2 px-2">
            💡 <span className="font-semibold">Tip:</span> Use Chrome DevTools (F12) → Responsive Design Mode (Ctrl+Shift+M) → 375px width
          </p>
          <p className="text-xs text-muted-foreground">
            React + Tailwind CSS v3 + shadcn/ui
          </p>
        </div>
      </div>
    </div>
  )
}
