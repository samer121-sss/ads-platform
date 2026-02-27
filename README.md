# MetaAds AI Platform v2.0

🚀 **LocalAI-powered multilingual ad generation platform**

Generate high-converting social media, email, and search ads in 10 languages using local AI models.

## ✨ Features

### 🤖 LocalAI Integration
- **100% Local** - No cloud dependencies, complete privacy
- **Multiple Backends** - Ollama, LM Studio, LocalAI, Jan.ai
- **Flexible Models** - Use any GGML quantized model
- **Fallback Templates** - Works offline with smart templates

### 🌍 10 Languages
English, Spanish, French, German, Chinese, Arabic, Portuguese, Turkish, Hindi, Russian

### 📊 6 Campaign Goals
- **Brand Awareness** - Eye-catching, memorable copy
- **Website Traffic** - Click-inducing headlines
- **Lead Generation** - Trust-building, benefit-focused
- **Sales** - Urgency, scarcity, conversion-optimized
- **Community Engagement** - Interactive, authentic voice
- **App Installation** - Feature-highlighted download CTAs

### 📱 Multi-Platform Support
- Social Media (Facebook, Instagram, TikTok, Twitter)
- Email Marketing
- Search Ads (Google, Bing)
- Custom Platforms

### 📈 Built-in Analytics
- Character count & optimization
- Readability scoring
- Call-to-action detection
- Urgency & persuasion analysis
- Budget estimation
- A/B test variant generation

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- LocalAI installed ([Setup Guide](./LOCALAI_SETUP.md))

### Installation

```bash
git clone https://github.com/yourusername/ads-platform.git
cd ads-platform
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### First Time Setup

1. **Start LocalAI** (in another terminal)
   ```bash
   ollama serve
   # or your preferred LocalAI backend
   ```

2. **Open MetaAds** → Settings (⚙️) → Configure:
   - Endpoint: `http://localhost:11434/api/generate`
   - Model: `mistral`
   - Click "Test" then "Connect"

3. **Select Language** and **Generate Ads**!

## 🎯 Usage

### Basic Workflow

1. **Select Language** - Choose from 10 supported languages
2. **Fill Campaign Info:**
   - Brand Name
   - Brand Description
   - Campaign Goal (6 options)
   - Platform (Social, Email, Search, Other)
   - Target Audience
   - Additional Notes
3. **Generate** - AI creates optimized ad copy in seconds
4. **Analyze** - View built-in analytics and optimization scores
5. **Copy** - Save to clipboard and use in your campaigns

### Campaign Goal Examples

#### Brand Awareness
```
"Discover what makes us different. Join 100K+ satisfied customers today."
```

#### Lead Generation
```
"Get exclusive insights—free. No credit card required. Sign up in 60 seconds."
```

#### Sales
```
"Limited: Extra 30% off everything today. Sale ends at midnight. Shop now →"
```

## 🏗️ Architecture

### Modular Design

```
src/
├── local-ai.js           # 🤖 AI generation engine (ONLY AI agent)
│   ├─ CREATIVE_PROMPTS   # 10 languages × 6 goals = 60 prompts
│   ├─ callLocalAI()      # API integration
│   └─ generateFallbackCopy()  # Offline support
├── main.js               # 🎮 UI Controller & orchestration
├── i18n.js              # 🌍 Internationalization (10 languages)
├── creative-specs.js    # 📊 Copy analysis & optimization
├── media-analyzer.js    # 🎨 Visual asset recommendations
├── meta-optimizer.js    # 📱 Platform-specific optimizations
└── style.css            # 🎨 Responsive design

index.html               # Entry point
package.json             # Dependencies
vite.config.mjs          # Build configuration
```

### Why This Architecture?

- **Single AI Source** - `local-ai.js` is the ONLY AI integration point
- **Clean Separation** - Each module has one responsibility
- **Easy Testing** - Functions are pure and composable
- **Extensible** - Add new languages/goals easily
- **No Dependencies** - Pure JavaScript (except Vite for build)

## 🔧 Development

### Commands

```bash
# Development server with hot reload
npm run dev

# Production build (optimized, minified)
npm run build

# Preview production build locally
npm run preview
```

### Project Structure

```
ads-platform/
├── src/
│   ├── local-ai.js          # AI engine
│   ├── main.js              # Application controller
│   ├── i18n.js              # Translations
│   ├── creative-specs.js    # Content analysis
│   ├── media-analyzer.js    # Visual recommendations
│   ├── meta-optimizer.js    # Platform optimization
│   └── style.css            # Styles
├── public/                  # Static assets
├── dist/                    # Production build
├── index.html               # HTML entry point
├── vite.config.mjs          # Vite configuration
├── LOCALAI_SETUP.md         # Setup instructions
└── README.md               # This file
```

## 📚 API Reference

### Local AI Generation

```javascript
import { generateAdCopy } from './src/local-ai.js'

const inputs = {
  brand: "Nike",
  description: "Premium athletic shoes",
  goal: "sales",        // awareness, traffic, leads, sales, engagement, appinstall
  platform: "social",   // social, email, search, other
  audience: "Athletes",
  notes: "New product launch"
};

const result = await generateAdCopy(inputs, 'en');
// Returns: { success, copy, message, source }
```

### Language Codes

```javascript
import { getLanguages, getLanguageName } from './src/i18n.js'

getLanguages()          // ['en', 'es', 'fr', 'de', 'zh', 'ar', 'pt', 'tr', 'hi', 'ru']
getLanguageName('es')   // 'Español'
```

### Content Analysis

```javascript
import { analyzeCreativeSpecs, validateCopy } from './src/creative-specs.js'

const copy = "Limited offer: 30% off today!"
const specs = analyzeCreativeSpecs(copy, 'social')
// Returns: { length, lengthScore, hasCallToAction, hasUrgency, ... }

const valid = validateCopy(copy)
// Returns: { isValid, issues, score }
```

## 🎨 Customization

### Add New Language

1. Edit `src/local-ai.js`:
   ```javascript
   const CREATIVE_PROMPTS = {
     // ... existing languages
     pt: {
       awareness: "Portuguese awareness prompt...",
       traffic: "Portuguese traffic prompt...",
       // ... etc
     }
   };
   ```

2. Edit `src/i18n.js`:
   ```javascript
   const translations = {
     // ... existing languages
     pt: {
       appTitle: 'Plataforma MetaAds AI',
       // ... all UI strings in Portuguese
     }
   };
   ```

### Add New Campaign Goal

1. Edit `src/local-ai.js` - add prompt for each language
2. Edit `src/main.js` - add option to goal dropdown
3. Add optimization logic in `src/meta-optimizer.js`

### Add New Platform Support

1. Edit `src/main.js` - add platform option
2. Create optimization in `src/meta-optimizer.js`
3. Add specs in `src/creative-specs.js`

## 🌐 Deployment

### Build for Production

```bash
npm run build  # Creates dist/ folder (optimized)
```

### Deploy to GitHub Pages

```bash
git add .
git commit -m "Deploy MetaAds v2.0"
git push origin main

# Then configure GitHub Pages to deploy from dist/ folder
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
# Follow prompts
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Self-Hosted

```bash
# Build
npm run build

# Serve dist/ folder with any HTTP server
python -m http.server --directory dist 8080
# or
npx http-server dist
```

## 📊 Performance

### Build Stats

- **JavaScript**: ~30KB (gzipped ~11KB)
- **CSS**: ~25KB (gzipped ~5KB)
- **HTML**: ~20KB (gzipped ~8KB)
- **Total**: ~92KB (gzipped ~24KB)

### Optimization

- ✅ Lazy loading
- ✅ CSS minification
- ✅ JavaScript tree-shaking
- ✅ Gzip compression
- ✅ Optimized fonts
- ✅ No external dependencies (except Vite)

## 🔒 Privacy & Security

- ✅ **100% Local Processing** - All AI runs on your machine
- ✅ **No API Keys Required** - No external services
- ✅ **No Data Tracking** - No analytics sent anywhere
- ✅ **Open Source** - Full transparency
- ✅ **Zero Telemetry** - No phone home

Your data never leaves your computer!

## 🐛 Troubleshooting

### Issue: "LocalAI Connection Failed"

**Solution:** 
1. Verify LocalAI is running: `curl http://localhost:11434/api/tags`
2. Check endpoint in Settings
3. Restart LocalAI service

### Issue: Slow Generation

**Solution:**
1. Use smaller model (Mistral 7B)
2. Reduce max_tokens in LocalAI settings
3. Check system resources
4. Use GPU acceleration if available

### Issue: Poor Quality Output

**Solution:**
1. Try larger model (13B)
2. Increase temperature in LocalAI (0.7-0.9)
3. Verify prompt specificity in `local-ai.js`

See [Language Support](./LOCALAI_SETUP.md) for detailed troubleshooting.

## 🚀 Roadmap

- [ ] Advanced prompt templates library
- [ ] Batch generation (100s of variations)
- [ ] Performance analytics dashboard
- [ ] A/B test result tracking
- [ ] Brand voice customization
- [ ] Fine-tuning models on brand data
- [ ] Export to multiple ad platforms
- [ ] API for external tools
- [ ] Mobile app
- [ ] Team collaboration features

## 📝 License

MIT License - Free for personal and commercial use

## 🙋 Support

**Setup Help:** See [LOCALAI_SETUP.md](./LOCALAI_SETUP.md)

**Issues:** 
- Check troubleshooting section above
- Review LocalAI documentation for your backend
- Open GitHub issue with details

**Contribute:** Pull requests welcome!

## 🌟 Credits

Built with:
- **Vite** - Build tool
- **LocalAI** - Local inference backends
- **Ollama** - Model management

## 📞 Contact

Questions? Feedback? Ideas?

- 📧 Email: support@metaads.local
- 🐙 GitHub: [issues](https://github.com/yourusername/ads-platform/issues)
- 🌐 Website: metaads.local

---

**Made with ❤️ for creators, marketers, and AI enthusiasts**

**Version:** 2.0  
**Last Updated:** February 27, 2026  
**Status:** ✅ Production Ready
