#!/bin/bash

# MetaAds Platform - GitHub Pages Deployment Script
# This script builds and deploys to GitHub Pages

echo "🚀 Building production version..."
npm run build

echo ""
echo "📦 Creating deployment..."

# Create dist folder copy for gh-pages
rm -rf gh-pages-deploy
cp -r dist/ gh-pages-deploy

cd gh-pages-deploy

# Initialize git in deploy directory
git init
git config user.email "deploy@metaads.local"
git config user.name "MetaAds Deployer"
git add .
git commit -m "Deploy MetaAds Platform v2.0 to GitHub Pages"

# Push to gh-pages branch
git push -f https://github.com/samer121-sss/ads-platform.git HEAD:gh-pages

echo ""
echo "✅ Deployment complete!"
echo ""
echo "🌐 Your app will be available at:"
echo "   https://samer121-sss.github.io/ads-platform/"
echo ""
echo "⏱️  It may take 1-2 minutes to update."

cd ..
