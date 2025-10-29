import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Wallet, Check } from "lucide-react"

export default function WelcomePage() {
  const navigate = useNavigate()

  useEffect(() => {
    document.title = "Welcome - Pulse AI"
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
      <div className="flex flex-col items-center space-y-8 max-w-sm w-full">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <Wallet className="w-7 h-7 text-primary-foreground" strokeWidth={2} />
          </div>
          <h1 className="text-3xl font-semibold tracking-tight">Pulse AI</h1>
        </div>

        {/* Subtitle */}
        <div className="text-center space-y-2">
          <p className="text-muted-foreground">
            Your Smart Finance Companion
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 w-full">
          <div className="flex items-start space-x-3 text-left">
            <div className="w-5 h-5 rounded-full border border-border bg-background flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Track expenses instantly</p>
              <p className="text-xs text-muted-foreground">Scan receipts or add manually</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 text-left">
            <div className="w-5 h-5 rounded-full border border-border bg-background flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">AI-powered insights</p>
              <p className="text-xs text-muted-foreground">Smart spending analysis</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 text-left">
            <div className="w-5 h-5 rounded-full border border-border bg-background flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium">Huawei ecosystem</p>
              <p className="text-xs text-muted-foreground">Seamless integration</p>
            </div>
          </div>
        </div>

        {/* Sign In Button */}
        <div className="w-full space-y-3 pt-4">
          <Button 
            className="w-full h-11"
            onClick={() => navigate('/dashboard')}
          >
            Sign in with HUAWEI ID
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Secure • Fast • Ecosystem Ready
          </p>
        </div>
      </div>
    </div>
  )
}

