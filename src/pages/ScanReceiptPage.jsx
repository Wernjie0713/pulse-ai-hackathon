import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../components/ui/button"
import { Card } from "../components/ui/card"
import { X, Camera, CheckCircle, Loader2 } from "lucide-react"

export default function ScanReceiptPage() {
  const navigate = useNavigate()
  const [isScanning, setIsScanning] = useState(true)
  const [scanned, setScanned] = useState(false)

  useEffect(() => {
    document.title = "Scan Receipt - Pulse AI"
  }, [])

  const handleScan = () => {
    setIsScanning(false)
    setTimeout(() => {
      setScanned(true)
    }, 1500)
  }

  const handleConfirm = () => {
    alert('Receipt processed successfully!')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-background">
      {isScanning && !scanned && (
        <>
          {/* Camera View Simulation */}
          <div className="min-h-screen bg-secondary">
            {/* Header */}
            <div className="p-4 flex items-center justify-between bg-card border-b">
              <h1 className="text-lg font-semibold">Scan Receipt</h1>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => window.location.href = '/dashboard'}
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Scanning Frame */}
            <div className="flex items-center justify-center p-6" style={{height: 'calc(100vh - 140px)'}}>
              <div className="w-full max-w-sm aspect-[3/4] relative border-2 border-dashed border-border rounded-lg">
                {/* Corner Brackets */}
                <div className="absolute top-0 left-0 w-12 h-12 border-l-4 border-t-4 border-primary"></div>
                <div className="absolute top-0 right-0 w-12 h-12 border-r-4 border-t-4 border-primary"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-l-4 border-b-4 border-primary"></div>
                <div className="absolute bottom-0 right-0 w-12 h-12 border-r-4 border-b-4 border-primary"></div>

                {/* Instruction */}
                <div className="absolute -bottom-12 left-0 right-0 text-center">
                  <p className="text-sm text-muted-foreground">
                    Position receipt inside the frame
                  </p>
                </div>
              </div>
            </div>

            {/* Capture Button */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center">
              <Button
                size="icon"
                className="w-16 h-16 rounded-full"
                onClick={handleScan}
              >
                <Camera className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </>
      )}

      {!isScanning && !scanned && (
        <div className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-primary" />
            <p className="text-lg font-semibold">Processing receipt...</p>
            <p className="text-sm text-muted-foreground mt-2">Extracting information</p>
          </div>
        </div>
      )}

      {scanned && (
        <div className="min-h-screen bg-background">
          {/* Header */}
          <div className="border-b bg-card p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-semibold">Receipt Scanned</h1>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground mt-1">
                  <CheckCircle className="w-4 h-4" />
                  <span>Information extracted</span>
                </div>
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

          {/* Extracted Data */}
          <div className="p-6 space-y-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Amount</span>
                <span className="text-2xl font-bold">RM 45.60</span>
              </div>
            </Card>

            <div className="space-y-2">
              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Merchant</span>
                  <span className="text-sm font-semibold">7-Eleven</span>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <span className="text-sm font-semibold">Groceries</span>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="text-sm font-semibold">Today, 2:30 PM</span>
                </div>
              </Card>
            </div>

            <Card className="p-4 bg-muted">
              <p className="text-xs font-medium text-muted-foreground mb-2">Items Detected</p>
              <div className="space-y-1 text-sm">
                <p>Mineral Water x2 - RM 5.00</p>
                <p>Sandwich - RM 8.50</p>
                <p>Snacks - RM 12.10</p>
                <p>Drinks - RM 20.00</p>
              </div>
            </Card>

            <Button 
              className="w-full"
              onClick={handleConfirm}
            >
              Confirm & Save
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
