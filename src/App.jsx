import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import WelcomePage from './pages/WelcomePage'
import DashboardPage from './pages/DashboardPage'
import ManualEntryPage from './pages/ManualEntryPage'
import ScanReceiptPage from './pages/ScanReceiptPage'
import TransactionsPage from './pages/TransactionsPage'
import PremiumPage from './pages/PremiumPage'
import PremiumDashboardPage from './pages/PremiumDashboardPage'
import GoalsPage from './pages/GoalsPage'
import CreateGoalPage from './pages/CreateGoalPage'
import WatchAlertPage from './pages/WatchAlertPage'
import WatchGlancePage from './pages/WatchGlancePage'
import TVDashboardPage from './pages/TVDashboardPage'
import DemoIndexPage from './pages/DemoIndexPage'

function App() {
  return (
    <Router>
      <Routes>
        {/* Demo Index */}
        <Route path="/demo" element={<DemoIndexPage />} />
        
        {/* Welcome & Authentication */}
        <Route path="/" element={<WelcomePage />} />
        
        {/* Freemium Features */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/manual-entry" element={<ManualEntryPage />} />
        <Route path="/scan-receipt" element={<ScanReceiptPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        
        {/* Premium Features */}
        <Route path="/premium" element={<PremiumPage />} />
        <Route path="/premium-dashboard" element={<PremiumDashboardPage />} />
        <Route path="/goals" element={<GoalsPage />} />
        <Route path="/create-goal" element={<CreateGoalPage />} />
        
        {/* Huawei Watch UI Mockups */}
        <Route path="/watch-alert" element={<WatchAlertPage />} />
        <Route path="/watch-glance" element={<WatchGlancePage />} />
        
        {/* Huawei Vision TV Dashboard */}
        <Route path="/tv-dashboard" element={<TVDashboardPage />} />
      </Routes>
    </Router>
  )
}

export default App
