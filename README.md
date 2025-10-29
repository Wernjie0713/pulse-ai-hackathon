# Pulse AI - Hackathon Prototype

A React-based frontend prototype for a freemium AI-powered expense tracking app with Huawei ecosystem integration.

## 🎯 Project Overview

**Pulse AI** is a smart financial companion that combines passive expense tracking (Freemium) with active AI coaching (Premium). The app integrates seamlessly with the Huawei ecosystem including Huawei Watch and Huawei Vision TV.

## ✨ Features

### Freemium Features (Passive Tracker)
- **Welcome/Login** - One-tap Huawei ID sign-in
- **Dashboard** - Monthly spending visualization with pie chart
- **Manual Entry** - 5-second expense logging
- **Scan Receipt** - ML Kit OCR for automatic receipt scanning

### Premium Features (Active Co-Pilot) - RM 9.99/month
- **Premium Dashboard** - AI insights and goal tracking
- **Goals Hub** - Savings goal management with progress tracking
- **Create Goal** - Voice-enabled goal creation with Celia AI
- **AI Coaching** - Proactive spending insights and recommendations

### Huawei Ecosystem Integration
- **Watch Alert** - Real-time spending intervention on Huawei Watch
- **Watch Glance** - Quick financial overview on watch face
- **TV Dashboard** - Family financial command center on Huawei Vision TV

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd pulse-ai-hackathon
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/demo
```

## 📱 Viewing the Prototype

### Mobile-First Responsive Design
The app is designed mobile-first without any phone frame wrapper, perfect for screenshots.

1. Open Chrome/Edge browser
2. Navigate to `http://localhost:5173/demo`
3. Press `F12` → `Ctrl+Shift+M` (Toggle Device Toolbar / Responsive Design Mode)
4. Select device: **iPhone 12 Pro** or **iPhone SE** or custom (**375px width**)
5. Click on any screen to view
6. Take screenshots directly for your presentation slides

### Available Routes

#### Demo Navigation
- `/demo` - Main navigation page (START HERE)

#### Freemium Screens
- `/` - Welcome/Login page
- `/dashboard` - Free dashboard with expense tracking
- `/manual-entry` - Manual transaction entry
- `/scan-receipt` - Receipt scanning with OCR

#### Premium Screens
- `/premium` - Upgrade to premium page
- `/premium-dashboard` - Premium dashboard with AI insights
- `/goals` - Goals hub
- `/create-goal` - Create new goal (with Celia voice)

#### Huawei Ecosystem Screens
- `/watch-alert` - Watch spending alert
- `/watch-glance` - Watch glance view
- `/tv-dashboard` - TV family dashboard (best viewed full screen)

## 🎨 Tech Stack

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS v3
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Build Tool**: Vite

## 📁 Project Structure

```
pulse-ai-hackathon/
├── src/
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   ├── pages/               # All screen pages
│   ├── lib/                 # Utility functions
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── public/                  # Static assets
└── package.json             # Dependencies
```

## 🎯 Key Screens Description

### 1. Welcome Page
- Clean onboarding experience
- Single "Sign in with HUAWEI ID" button
- Feature highlights

### 2. Dashboard (Free)
- Monthly spending overview with categories
- Recent transactions feed
- Bottom navigation
- FAB button for adding transactions

### 3. Manual Entry
- Large amount input field
- Category selection grid
- Quick date/merchant/notes fields
- Save in 5 seconds

### 4. Scan Receipt
- Full-screen camera simulation
- OCR processing animation
- Auto-extracted data confirmation
- AI category detection

### 5. Premium Dashboard
- AI insight cards
- Goals carousel with progress
- Recent transactions
- Premium badge

### 6. Goals Hub
- All active goals with progress bars
- Achievement badges
- Monthly targets
- AI tips per goal

### 7. Create Goal
- Voice input with Celia
- Manual form entry
- AI calculation preview
- Success probability

### 8. Watch Alert (The "Wow" Moment)
- Full-screen alert on purchase attempt
- Haptic feedback simulation
- Clear impact messaging
- Approve/Reconsider buttons

### 9. Watch Glance
- Pulse score display
- Main goal circular progress
- Quick spending stats
- Always-on display simulation

### 10. TV Dashboard
- 3-column family dashboard
- Cash flow overview
- Category burn rate
- Family goals progress
- Member spending tracking

## 🎭 Demo Tips

1. **Start at `/demo`** - This is your navigation hub
2. **Use Chrome Device Toolbar** - For best mobile experience
3. **Follow the User Flow**:
   - Welcome → Dashboard → Add Transaction
   - Dashboard → Upgrade → Premium Dashboard → Goals
   - Watch Alert (show the intervention)
   - TV Dashboard (show family view)
4. **All interactions are predefined** - Buttons lead to next screens
5. **Data is static** - This is a visual prototype only

## 🛠️ Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📝 Notes

- This is a **frontend-only prototype** with predefined data
- No backend or database integration
- All interactions are simulated
- Optimized for 375px mobile viewport
- Built specifically for hackathon demonstration

## 🎨 Design Philosophy

- **Freemium = Passive**: Fast, simple data logging
- **Premium = Active**: AI intervention and coaching
- **Huawei Integration**: Ecosystem as competitive advantage
- **shadcn/ui Style**: Clean, modern, accessible design

## 🔮 Future Enhancements (Not Implemented)

- Backend API integration
- Real authentication with Huawei ID
- Actual ML Kit integration
- Real-time watch synchronization
- Multi-user family accounts
- Data persistence
- Animation improvements

## 👨‍💻 Built For

Hackathon Competition - Frontend Prototype Demo

---

**Happy Hacking! 🚀**
