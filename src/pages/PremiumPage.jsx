import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { X, Watch, Trophy, Tv, Check } from "lucide-react"

export default function PremiumPage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "Upgrade to Premium - Pulse AI"
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h1 className="text-lg font-semibold">Upgrade to Premium</h1>
              <Badge variant="secondary">PRO</Badge>
            </div>
            <p className="text-sm text-muted-foreground">Unlock all features</p>
          </div>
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

      <div className="p-6 space-y-6 pb-32">
        {/* Hero Statement */}
        <div className="text-center py-4">
          <h2 className="text-xl font-semibold mb-2">
            Your AI-Powered Financial Co-Pilot
          </h2>
          <p className="text-sm text-muted-foreground">
            Get proactive insights and smart interventions
          </p>
        </div>

        {/* Feature Cards */}
        <div className="space-y-3">
          {/* Watch Feature */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Watch className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">Proactive Watch Alerts</h3>
                  <p className="text-xs text-muted-foreground">
                    Get notified on your Huawei Watch before you overspend. Our AI intervenes in real-time to keep you on track.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Goals Feature */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">Achieve Your Goals</h3>
                  <p className="text-xs text-muted-foreground">
                    Set goals for a vacation, new car, or dream purchase. Our AI creates a personalized plan and keeps you motivated.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* TV Dashboard Feature */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Tv className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">Big Screen Dashboard</h3>
                  <p className="text-xs text-muted-foreground">
                    View your entire family's financial health on your Huawei Vision TV. Perfect for family budget meetings.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* What You'll Get */}
        <Card className="bg-muted">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-3">What's Included</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs">Unlimited goal tracking</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs">Real-time spending alerts on Watch</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs">AI coaching and insights</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs">Huawei Vision TV dashboard</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-xs">Family financial management</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-muted-foreground">Unlock Premium</p>
              <p className="text-xl font-bold">RM 9.99<span className="text-sm font-normal text-muted-foreground">/month</span></p>
            </div>
            <Badge>7-day free trial</Badge>
          </div>
          <Button 
            className="w-full"
            onClick={() => navigate('/premium-dashboard')}
          >
            Start Free Trial
          </Button>
          <p className="text-xs text-center text-muted-foreground mt-2">
            Cancel anytime • No credit card required
          </p>
        </div>
      </div>
    </div>
  )
}
