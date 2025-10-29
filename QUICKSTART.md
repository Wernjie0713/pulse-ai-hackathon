# 🚀 Quick Start Guide

## Run the Application

1. Open terminal in the project folder:
```bash
cd C:\laragon\www\pulse-ai-hackathon
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and go to:
```
http://localhost:5173/demo
```

## 🎯 Demo Flow for Presentation

### Option 1: Full User Journey
1. Start at `/demo` (navigation hub)
2. Click "Welcome / Login" → Show Huawei ID sign-in
3. Click "Free Dashboard" → Show expense tracking
4. Click "Manual Entry" → Show 5-second logging
5. Back to Dashboard → Click "Goals" (locked) → Show upgrade page
6. Click "Start Free Trial" → Premium Dashboard
7. Click "Goals Hub" → Show goal tracking
8. Show "Watch Alert" → **THE WOW MOMENT** 🎯
9. Show "TV Dashboard" → Family view

### Option 2: Feature Highlights
1. `/demo` - Start here
2. `/dashboard` - Free version
3. `/scan-receipt` - AI OCR
4. `/premium-dashboard` - Premium features
5. `/watch-alert` - **Killer feature**
6. `/tv-dashboard` - Ecosystem integration

### Option 3: Quick 2-Minute Demo
1. Start: `/` (Welcome)
2. Core: `/dashboard` (Free tracking)
3. Wow: `/watch-alert` (Real-time intervention)
4. Value: `/premium` (Upgrade pitch)
5. Vision: `/tv-dashboard` (Family dashboard)

## 📱 Mobile View Setup (For Screenshots)

### Chrome DevTools - Responsive Design Mode
1. Press `F12` to open DevTools
2. Press `Ctrl+Shift+M` to toggle device toolbar (Responsive Design Mode)
3. Select "iPhone 12 Pro" or "iPhone SE" or set custom width to 375px
4. Now navigate through the pages and take screenshots
5. The design is mobile-first, so it looks best at 375px width

## 🎨 All Available Screens

### Freemium (Blue Theme)
- `/` - Welcome page with Huawei sign-in
- `/dashboard` - Expense tracking dashboard
- `/manual-entry` - Quick expense entry
- `/scan-receipt` - Receipt OCR scanner

### Premium (Purple Theme)
- `/premium` - Upgrade page (RM 9.99/month)
- `/premium-dashboard` - AI insights dashboard
- `/goals` - Goals management hub
- `/create-goal` - Voice-enabled goal creation

### Watch (Dark Theme)
- `/watch-alert` - Spending intervention alert
- `/watch-glance` - Quick financial glance

### TV (Full Screen)
- `/tv-dashboard` - Family financial dashboard

## 💡 Presentation Tips

1. **Use DevTools Responsive Mode**: Set to 375px width for perfect mobile screenshots
2. **Use Multiple Tabs**: Open key screens in different tabs for quick switching
3. **Start with `/demo`**: Easy navigation between screens
4. **Highlight the Wow**: Watch alert is the unique selling point
5. **Show Ecosystem**: Watch → Phone → TV integration
6. **No Phone Frame**: Clean design perfect for slide screenshots

## ⚡ Key Features to Highlight

### Free Tier
- ✅ Instant expense logging (5 seconds)
- ✅ AI-powered receipt scanning
- ✅ Monthly spending visualization
- ✅ Category tracking

### Premium Tier (RM 9.99/month)
- ✅ Proactive watch alerts (before overspending)
- ✅ AI coaching and insights
- ✅ Goal setting with voice (Celia)
- ✅ Family dashboard on TV
- ✅ Predictive spending analysis

### Ecosystem Integration
- 🎯 **Huawei Watch**: Real-time intervention
- 📱 **Huawei Phone**: Core tracking app
- 📺 **Huawei Vision TV**: Family dashboard
- 🗣️ **Celia AI**: Voice goal creation

## 🎭 Demo Script Example

> "Hi everyone! This is **Pulse AI** - not just another expense tracker.
>
> *[Show `/dashboard`]* In the free version, you track expenses fast - manual entry or scan receipts with AI.
>
> *[Show `/premium-dashboard`]* But here's where it gets interesting. Premium unlocks your AI co-pilot.
>
> *[Show `/watch-alert`]* **This is the game-changer.** You're about to buy something. Your Huawei Watch buzzes. It says 'This RM 150 purchase will PAUSE your Watch Goal.' You can approve or reconsider. This is intervention, not just tracking.
>
> *[Show `/tv-dashboard`]* And for families? Your entire household financial health on Huawei Vision TV. One glance, complete control.
>
> That's Pulse AI - from passive tracking to active coaching, powered by the Huawei ecosystem."

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Styles Not Loading
```bash
# Restart dev server
Ctrl+C (stop)
npm run dev (restart)
```

### Components Not Found
```bash
# Reinstall dependencies
npm install
```

## 📞 Need Help?

Check `README.md` for full documentation.

---

**Now go wow those judges! 🏆**

