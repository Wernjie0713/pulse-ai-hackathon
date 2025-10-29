# Pulse AI - Deployment Guide

## 📦 GitHub Setup & Deployment

### Step 1: Create GitHub Repository

1. Go to: https://github.com/new
2. Repository name: `pulse-ai-hackathon`
3. Description: `Pulse AI - Smart expense tracking app with Huawei ecosystem integration`
4. Visibility: **Public** ✅
5. **DO NOT** check any initialization options
6. Click "Create repository"

### Step 2: Push Your Code

Replace `YOUR_USERNAME` with your GitHub username:

```bash
# Add GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/pulse-ai-hackathon.git

# Push code to main branch
git push -u origin main
```

**Alternative: If you prefer SSH:**
```bash
git remote add origin git@github.com:YOUR_USERNAME/pulse-ai-hackathon.git
git push -u origin main
```

### Step 3: Verify on GitHub

Visit: `https://github.com/YOUR_USERNAME/pulse-ai-hackathon`

You should see all your files! ✅

---

## 🚀 Netlify Deployment

### Option 1: Deploy via Netlify Website (Easiest)

#### A. Sign Up / Login
1. Go to: https://www.netlify.com/
2. Click "Sign up" or "Log in"
3. Choose "Sign up with GitHub" for easiest integration

#### B. Import from GitHub
1. Once logged in, click "Add new site" → "Import an existing project"
2. Click "Deploy with GitHub"
3. Authorize Netlify to access your GitHub repositories
4. Select your repository: `pulse-ai-hackathon`

#### C. Configure Build Settings
Netlify should auto-detect Vite settings:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18 or higher (usually auto-detected)

If not auto-detected, enter them manually.

#### D. Deploy!
1. Click "Deploy site"
2. Wait 1-2 minutes for build to complete
3. Your site will be live at: `https://random-name-123456.netlify.app`

#### E. (Optional) Custom Domain
1. Click "Site settings" → "Domain management"
2. Click "Add custom domain"
3. Enter your domain or use Netlify subdomain
4. For a better URL, click "Change site name" to get:
   - Example: `pulse-ai-hackathon.netlify.app`

---

### Option 2: Deploy via Netlify CLI

#### A. Install Netlify CLI
```bash
npm install -g netlify-cli
```

#### B. Login to Netlify
```bash
netlify login
```
(This will open your browser to authenticate)

#### C. Initialize Netlify Site
```bash
netlify init
```

Follow the prompts:
- "What would you like to do?" → **Create & configure a new site**
- "Team:" → Select your team
- "Site name:" → `pulse-ai-hackathon` (or leave blank for random)
- "Build command:" → `npm run build`
- "Directory to deploy:" → `dist`

#### D. Deploy
```bash
# Deploy to production
netlify deploy --prod
```

---

## 🎯 Build Configuration

### Create netlify.toml (Optional but Recommended)

Create this file in your project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Why add this?**
- Ensures consistent builds
- Fixes React Router (SPA redirect)
- Sets correct Node version

**After creating this file:**
```bash
git add netlify.toml
git commit -m "Add Netlify configuration"
git push
```

Netlify will automatically redeploy!

---

## ✅ Post-Deployment Checklist

After deployment, test these:

- [ ] Visit your Netlify URL
- [ ] Navigate to `/demo` - All links work
- [ ] Test Welcome → Dashboard flow
- [ ] Try FAB menu (Add transaction)
- [ ] Test month navigation
- [ ] Navigate to Premium features
- [ ] Check Watch UI pages
- [ ] View TV Dashboard
- [ ] Test browser back/forward
- [ ] Verify all page titles show correctly

---

## 🐛 Common Issues & Solutions

### Issue 1: 404 on Refresh
**Problem:** Refreshing any page shows 404

**Solution:** Add `netlify.toml` with redirects (see above)

### Issue 2: Build Fails
**Problem:** Netlify build fails with errors

**Solutions:**
```bash
# Test locally first
npm run build

# If it works locally, check Node version on Netlify:
# Site settings → Build & deploy → Environment → Edit variables
# Add: NODE_VERSION = 18
```

### Issue 3: Blank Page
**Problem:** Deployment succeeds but site is blank

**Solutions:**
- Check browser console for errors
- Verify `dist` folder was published (not `build` or `public`)
- Check base URL in `vite.config.js` matches your domain

### Issue 4: Slow First Load
**Problem:** Initial page load is slow

**Solution:** This is normal for free tier. Consider:
- Netlify Pro (faster edge network)
- Image optimization
- Code splitting (already configured in Vite)

---

## 🔄 Continuous Deployment

Once connected, Netlify will auto-deploy on every push to main:

```bash
# Make changes to your code
git add .
git commit -m "Update feature X"
git push

# Netlify automatically builds and deploys! 🚀
```

---

## 📊 Monitoring & Analytics

After deployment, you can:

1. **View Analytics:**
   - Site dashboard → Analytics
   - See visitor count, page views, etc.

2. **Check Build Logs:**
   - Site dashboard → Deploys
   - Click any deploy to see logs

3. **Preview Deploy (for testing):**
   ```bash
   netlify deploy
   # (without --prod flag)
   # Get a preview URL to test before production
   ```

---

## 🎉 You're Live!

Your Pulse AI app is now deployed and accessible worldwide!

**Share your links:**
- GitHub: `https://github.com/YOUR_USERNAME/pulse-ai-hackathon`
- Live Site: `https://pulse-ai-hackathon.netlify.app`
- Demo Page: `https://pulse-ai-hackathon.netlify.app/demo`

**For hackathon submission:**
- ✅ GitHub repository URL
- ✅ Live demo URL
- ✅ README.md with project info
- ✅ Professional deployment

---

## 🏆 Bonus Tips

### Add Deployment Badge to README

```markdown
[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-SITE-ID/deploy-status)](https://app.netlify.com/sites/YOUR-SITE-NAME/deploys)
```

### Enable Branch Previews
- Go to: Site settings → Build & deploy → Deploy contexts
- Enable "Branch deploys: All"
- Now every branch gets its own preview URL!

### Set Environment Variables (if needed later)
- Site settings → Build & deploy → Environment
- Add any API keys or secrets here

---

**Need Help?**
- Netlify Docs: https://docs.netlify.com/
- Netlify Support: https://answers.netlify.com/

---

Generated for: Pulse AI Hackathon Project
Status: Ready to Deploy! 🚀

