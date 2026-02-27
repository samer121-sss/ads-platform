# 🚀 GitHub Deployment Guide

## Your GitHub Deployment Link

**Once deployed, your app will be live at:**
```
https://samer121-sss.github.io/ads-platform/
```

## Step-by-Step Deployment

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: **ads-platform**
3. Description: "MetaAds AI Platform - LocalAI-powered multilingual ad generation"
4. Choose Public (so it's accessible)
5. Click "Create repository"

### Step 2: Push Initial Commit

Run these commands in `/home/sa/Desktop/ads-platform/`:

```bash
git branch -M main
git push -u origin main
```

### Step 3: Deploy to GitHub Pages

**Option A: Using the deployment script (Easiest)**
```bash
./deploy.sh
```

**Option B: Manual deployment**
```bash
# 1. Build the project
npm run build

# 2. Push the dist folder to gh-pages branch
git push -f https://github.com/samer121-sss/ads-platform.git HEAD:gh-pages
```

### Step 4: Configure GitHub Pages

1. Go to https://github.com/samer121-sss/ads-platform
2. Click **Settings**
3. Click **Pages** (left sidebar)
4. Under "Build and deployment":
   - Source: **Deploy from a branch**
   - Branch: **gh-pages**
   - Folder: **/ (root)**
5. Click **Save**

### Step 5: Wait for Deployment

- GitHub Pages deployment takes 1-2 minutes
- Once complete, visit: **https://samer121-sss.github.io/ads-platform/**

## Complete Workflow

### First Time Setup
```bash
cd /home/sa/Desktop/ads-platform

# 1. Push source code
git push -u origin main

# 2. Build and deploy to GitHub Pages
./deploy.sh
```

### Future Updates
```bash
# Make changes to source code
# Then deploy:
./deploy.sh
```

## Automated GitHub Actions (Optional)

For automatic deployment on every push, create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

Then every time you push to `main`, it automatically deploys!

## Troubleshooting

### "Repository not found" error
- Make sure you created the repo on GitHub first
- Check username spelling: **samer121-sss**
- Ensure the repo is public

### Pages not updating
- Clear browser cache (Ctrl+Shift+Delete)
- Wait 2-3 minutes for deployment
- Check GitHub Actions tab for build errors

### "Permission denied" when deploying
- Make sure you have GitHub CLI configured
- Or use HTTPS URLs (already configured in this guide)
- Check if your GitHub account has permission

## After Deployment

Your MetaAds Platform will be live at:

🌐 **https://samer121-sss.github.io/ads-platform/**

### Accessing Your App

1. Open https://samer121-sss.github.io/ads-platform/
2. Settings (⚙️) → Enter LocalAI endpoint
3. Select language
4. Generate ads!

### Sharing

You can now share:
- Live app: https://samer121-sss.github.io/ads-platform/
- Source code: https://github.com/samer121-sss/ads-platform
- Documentation: https://github.com/samer121-sss/ads-platform/blob/main/README.md

## Quick Commands Reference

```bash
# Development
npm run dev              # Local development server
npm run build            # Production build
npm run preview          # Preview built app

# Deployment
./deploy.sh              # One-command deployment to GitHub Pages
git push -u origin main  # Push source code to GitHub
```

## Environment

- **Repository**: https://github.com/samer121-sss/ads-platform
- **Live App**: https://samer121-sss.github.io/ads-platform/
- **Branch**: main
- **Deploy Branch**: gh-pages

---

**Need help?** Check [README.md](README.md) or [LOCALAI_SETUP.md](LOCALAI_SETUP.md)
