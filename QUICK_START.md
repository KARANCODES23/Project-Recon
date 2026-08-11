# 🚀 Quick Start Guide - PhishGuard 360 Prototype Publishing

Complete guide to understanding, deploying, and showcasing the Project-Recon (PhishGuard 360) system.

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Quick Start (5 minutes)](#quick-start-5-minutes)
3. [Full Deployment (30 minutes)](#full-deployment-30-minutes)
4. [Showcase Site Only](#showcase-site-only)
5. [Troubleshooting](#troubleshooting)

---

## Project Overview

**PhishGuard 360** is an AI-powered email phishing detection system with:

- **3-Layer Defense:** Database checker → ML model → LLM reasoning
- **370ms Average Latency:** Most emails processed in milliseconds
- **80%+ Accuracy:** Trained on 1000+ phishing emails
- **Production Ready:** Docker, monitoring, health checks included
- **Chrome Extension:** Works seamlessly with Gmail

### Key Components

```
Chrome Extension (Gmail UI)
        ↓
Flask Backend (Python)
        ↓
3 Detection Layers:
  1. Database Checker (< 10ms)
  2. DistilBERT ML (50-200ms)
  3. Gemini LLM (500ms-2s)
        ↓
SQLite + Redis Storage
```

---

## Quick Start (5 minutes)

### Option 1: View Showcase Site Only

No installation needed! Just view the interactive demo:

```bash
# Navigate to the showcase site folder
cd showcase-site

# Option A: Simple Python server
python -m http.server 8000
# Visit: http://localhost:8000

# Option B: Node.js server
npx serve
# Visit: http://localhost:3000
```

Then:
1. Click "See Demo" on the hero section
2. Try sample emails (Safe/Phishing/Suspicious)
3. See how threat detection works

### Option 2: Run Full System with Docker

```bash
# Make sure Docker is running first!

# 1. Clone and navigate
git clone https://github.com/KARANCODES23/Project-Recon.git
cd project-recon-prototype-showcase

# 2. Configure environment
cp .env.template .env
# Edit .env and add your Google Gemini API key

# 3. Start all services
docker-compose up -d

# 4. Wait for startup (~30 seconds)
sleep 30

# 5. Check health
curl http://localhost:5001/api/health

# 6. Access the system
echo "API Dashboard: http://localhost:5001"
echo "Document Manager: http://localhost:5001/documents.html"
echo "Training Center: http://localhost:5001/training.html"
echo "Monitoring: http://localhost:9090"
```

### Option 3: Run Backend Locally (Python)

```bash
# 1. Install dependencies
cd flask-backend
pip install -r requirements.txt

# 2. Run the Flask app
python app.py

# 3. In another terminal, load the Chrome extension
# - Open chrome://extensions
# - Enable Developer Mode
# - Load unpacked → select chrome-extension/ folder
# - Go to Gmail and start scanning!
```

---

## Full Deployment (30 minutes)

### Prerequisites

- Docker & Docker Compose
- Chrome Browser (v90+)
- Google Gemini API Key (free from https://aistudio.google.com)
- 2GB RAM minimum
- Internet connection

### Step 1: Clone Repository

```bash
git clone https://github.com/KARANCODES23/Project-Recon.git
cd project-recon-prototype-showcase
```

### Step 2: Get Google Gemini API Key

1. Visit https://aistudio.google.com
2. Sign in with Google account
3. Click "Create API key"
4. Copy the key

### Step 3: Configure Environment

```bash
# Copy template
cp .env.template .env

# Edit with your API key
nano .env  # or use your editor

# Add this line:
# GOOGLE_API_KEY=your_key_here
```

### Step 4: Start All Services

```bash
# Start Docker containers
docker-compose up -d

# Monitor startup
docker-compose logs -f

# Wait for "Layer 2 Model Classifier initialized" message
# Then press Ctrl+C to stop logs
```

### Step 5: Verify All Services

```bash
# Health check
curl http://localhost:5001/api/health

# View running containers
docker-compose ps

# Expected output:
# - nginx (port 80)
# - flask-backend (port 5001)
# - redis (port 6379)
# - prometheus (port 9090)
```

### Step 6: Load Chrome Extension

1. Open `chrome://extensions`
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select `chrome-extension/` folder
5. Pin extension to toolbar

### Step 7: Test in Gmail

1. Go to Gmail (https://mail.google.com)
2. Open any email
3. Click PhishGuard 360 extension icon
4. Select "Scan Email"
5. See the analysis in sidebar

### Step 8: Access All Services

| Service | URL | Purpose |
|---------|-----|---------|
| **API Dashboard** | http://localhost:5001 | Main interface |
| **Documents** | http://localhost:5001/documents.html | Upload emails |
| **Training** | http://localhost:5001/training.html | Fine-tune models |
| **Monitoring** | http://localhost:9090 | System metrics |
| **Production App** | http://localhost:80 | Nginx proxy |

---

## Showcase Site Only

If you just want to showcase the project without running the full backend:

### 1. Quick View (No Installation)

```bash
cd showcase-site
python -m http.server 8000
# Open: http://localhost:8000
```

### 2. Deploy to GitHub Pages

```bash
# 1. Push to gh-pages branch
git checkout -b gh-pages
git add showcase-site/
git commit -m "Add showcase site"
git push origin gh-pages

# 2. Enable in repository settings:
# - Go to Settings → Pages
# - Select "gh-pages" as source
# - Click Save

# 3. Site live at:
# https://username.github.io/Project-Recon
```

### 3. Deploy to Netlify

```bash
# 1. Connect GitHub repo to Netlify
# - https://app.netlify.com/
# - "New site from Git"
# - Select repository

# 2. Configure build settings:
# - Build command: (leave empty)
# - Publish directory: showcase-site/

# 3. Deploy and get live URL
```

### 4. Deploy to Vercel

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel --prod

# 3. Choose:
# - Project name: Project-Recon
# - Framework: Other
# - Root directory: showcase-site

# 4. Get live URL from output
```

---

## Understanding the System

### Architecture Overview

```
┌─── Gmail ───┐
│   Chrome    │
│ Extension   │
└──────┬──────┘
       │ (HTTP/REST)
       ↓
┌─────────────────────────────┐
│  Flask Backend (Port 5001)  │
├─────────────────────────────┤
│ Layer 1: Database Checker   │ ← Fast (< 10ms)
│ Layer 2: DistilBERT ML      │ ← Medium (50-200ms)
│ Layer 3: Gemini LLM + RAG   │ ← Deep (500ms-2s)
└──────┬──────────────────────┘
       │
       ↓
┌──────────────────────────────┐
│  Data Storage                │
│  - SQLite: rag_database.db   │
│  - Redis: Cache              │
│  - Files: Models & embeddings│
└──────────────────────────────┘
```

### How Email Analysis Works

1. **User Action:** Right-click email in Gmail
2. **Extension:** Extracts email content, sends to backend
3. **Layer 1:** Checks sender domain, known phishing patterns (~10ms)
   - If high confidence threat → Return THREAT
   - If high confidence safe → Return SAFE
   - Otherwise → Continue to Layer 2
4. **Layer 2:** DistilBERT ML model analyzes content (50-200ms)
   - If very confident → Return verdict
   - Otherwise → Continue to Layer 3
5. **Layer 3:** Gemini LLM with user context (500ms-2s)
   - Uses RAG to retrieve personal documents
   - Deep analysis of social engineering
   - Final verdict with reasoning
6. **Result:** Displayed in extension sidebar with confidence score

### Three Detection Layers Explained

#### Layer 1: Database & Pattern Checker

```
Input: Email
├─ Check sender domain reputation
├─ Look for known phishing URLs
├─ Pattern match for credential harvesting
├─ Check for common attack templates
└─ Calculate threat score

Decision:
- High score → THREAT (stop, don't check further)
- Low score → SAFE (stop, don't check further)
- Medium score → Continue to Layer 2
```

#### Layer 2: DistilBERT ML Classifier

```
Input: Email content (if passed Layer 1)
├─ Tokenize email text
├─ DistilBERT embeddings (768 dimensions)
├─ Classification head (Safe/Threat)
├─ Calculate confidence probability
└─ Output: Verdict + Confidence

Decision:
- High confidence → Return verdict (stop)
- Low confidence → Continue to Layer 3
```

#### Layer 3: Gemini LLM Detective

```
Input: Email + Retrieved context (if low confidence)
├─ Retrieve relevant documents from RAG
├─ Feed to Gemini with chain-of-thought prompts
├─ Analyze:
│  ├─ Social engineering techniques
│  ├─ Impersonation attempts
│  ├─ Context with user documents
│  └─ Business email compromise signs
└─ Output: Final verdict + Detailed reasoning

Decision:
- This is the final layer → Always return verdict
```

### Performance: Conditional-Compute Optimization

```
Expected Timeline:
┌────────────────────────────────────────┐
│ Email Arrives                          │
└────────┬───────────────────────────────┘
         ↓ (All emails)
    Layer 1: 10ms
         ├─→ 60% return verdict here ✓
         └─→ 40% continue
            ↓
       Layer 2: 100ms
            ├─→ 20% return verdict here ✓
            └─→ 20% continue
               ↓
          Layer 3: 1000ms
               └─→ Final verdict ✓

Average Latency:
E[T] = 10 + (0.4)×100 + (0.4×0.8)×1000 ≈ 370ms
```

---

## Testing the System

### Manual Testing

```bash
# 1. Test Layer 1 (database checker)
curl -X POST http://localhost:5001/api/scan \
  -H 'Content-Type: application/json' \
  -d '{
    "email_text": "Urgent: Verify your paypal account",
    "sender": "verify@paypal-secure.com"
  }'

# 2. Check document upload
curl -X POST http://localhost:5001/api/user/test/documents \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Sample Document",
    "content": "Test content",
    "type": "email",
    "tags": ["test"]
  }'

# 3. Check training status
curl http://localhost:5001/api/model/training/status

# 4. View RAG statistics
curl http://localhost:5001/api/rag/status
```

### Automated Testing

```bash
# Run test suite
cd flask-backend
python test_backend.py

# Run individual layer tests
python test_layers_independently.py

# Run enhancement detection tests
python test_enhanced_detection.py
```

### Performance Benchmarking

```bash
# Measure latency across different email sizes
python -c "
import time
import requests

urls = [
    ('Small', 'small email'),
    ('Medium', 'medium sized email with more content'),
    ('Large', 'large email' * 100)
]

for name, email in urls:
    start = time.time()
    requests.post('http://localhost:5001/api/scan',
        json={'email_text': email})
    elapsed = (time.time() - start) * 1000
    print(f'{name}: {elapsed:.1f}ms')
"
```

---

## Troubleshooting

### Docker Issues

**Problem:** `docker-compose: command not found`
```bash
# Solution: Install Docker Compose
sudo curl -L https://github.com/docker/compose/releases/download/latest/docker-compose-$(uname -s)-$(uname -m) -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

**Problem:** Port already in use (5001, 6379, 9090, etc.)
```bash
# Find process using port
lsof -i :5001

# Stop container
docker-compose down

# Or use different port
docker run -p 5002:5001 phishguard-backend
```

**Problem:** API not responding
```bash
# Check container status
docker-compose ps

# View logs
docker-compose logs flask-backend

# Restart services
docker-compose restart
```

### Extension Issues

**Problem:** Extension not loading
- Check manifest.json is valid
- Verify chrome-extension folder exists
- Make sure Developer mode is enabled
- Try "Remove" then "Load unpacked" again

**Problem:** "Cannot reach backend" error
- Ensure Flask is running: `curl http://localhost:5001/api/health`
- Check CORS settings in app.py
- Verify API endpoint in extension config

**Problem:** Gmail integration not working
- Refresh Gmail page
- Check Content Security Policy (CSP) in manifest
- Verify permissions in manifest.json
- Check browser console for errors

### Performance Issues

**Problem:** Scans taking >2 seconds
```bash
# Check system resources
docker stats

# Limit concurrent requests
# Edit docker-compose.yml:
#   deploy:
#     resources:
#       limits:
#         cpus: '2'
#         memory: 2G

# Restart
docker-compose up -d
```

**Problem:** High memory usage
```bash
# Check what's using memory
docker top flask-backend

# Reduce model size (use distilbert instead of bert)
# Already configured - verify in config.py

# Increase available memory
# Edit docker-compose.yml and increase 'memory' limit
```

### API Issues

**Problem:** 401 Unauthorized errors
- Check API key is set in .env
- Verify key is valid for Google Gemini

**Problem:** 500 Server errors
```bash
# View detailed logs
docker-compose logs -f flask-backend

# Check for missing dependencies
docker exec flask-backend pip list | grep -E "torch|transformers|flask"

# Rebuild container
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

**Problem:** Model not loading
```bash
# Check model files exist
docker exec flask-backend ls -la models/

# Download model
docker exec flask-backend python -c "
from transformers import AutoTokenizer, AutoModelForSequenceClassification
AutoTokenizer.from_pretrained('cybersectony/phishing-email-detection-distilbert_v2.1')
AutoModelForSequenceClassification.from_pretrained('cybersectony/phishing-email-detection-distilbert_v2.1')
"

# Restart
docker-compose restart
```

### Showcase Site Issues

**Problem:** Styles not loading
- Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
- Check console for CSS file path errors
- Verify styles.css is in showcase-site folder

**Problem:** Demo not working
- Open browser console (F12)
- Check for JavaScript errors
- Verify script.js loaded correctly
- Try sample emails first

---

## Key Endpoints

### API Routes

```
GET /api/health
  - System health check
  - Returns: {status, components, timestamp}

POST /api/scan
  - Analyze email
  - Input: {email_text, sender}
  - Returns: {verdict, confidence, layers_used, reasoning}

GET /api/metrics
  - Prometheus metrics
  - Returns: System statistics

POST /api/user/:user_id/documents
  - Upload document for RAG
  - Input: {name, content, type, tags}

GET /api/model/training/status
  - Training readiness check
  - Returns: {ready, samples, class_balance, requirements_met}

POST /api/model/training/start
  - Start fine-tuning on labeled data
  - Input: {sample_size, epochs, learning_rate}
```

---

## Documentation

- 📖 **Full Understanding:** See [PROJECT_UNDERSTANDING.md](../PROJECT_UNDERSTANDING.md)
- 🛠️ **Showcase Site:** See [showcase-site/README.md](../showcase-site/README.md)
- 📝 **Implementation:** See [IMPLEMENTATION_COMPLETE.md](../IMPLEMENTATION_COMPLETE.md)
- 🎯 **Presentation:** See [PRESENTATION_GUIDE.md](../PRESENTATION_GUIDE.md)

---

## Next Steps

After successful deployment:

1. **Customize for Your Needs**
   - Update .env with your API keys
   - Fine-tune models on your data
   - Upload personal documents to RAG

2. **Monitor System**
   - Check Prometheus dashboard
   - Review scan history and patterns
   - Monitor resource usage

3. **Share with Others**
   - Deploy showcase site
   - Share extension with team
   - Gather feedback

4. **Improve Models**
   - Upload labeled emails
   - Fine-tune Layer 2
   - Adjust threat thresholds

---

## Support

- 🐙 GitHub: https://github.com/KARANCODES23/Project-Recon
- 📧 Issues: https://github.com/KARANCODES23/Project-Recon/issues
- 💬 Discussions: https://github.com/KARANCODES23/Project-Recon/discussions

---

**🎉 You're all set! Start exploring PhishGuard 360 and enjoy advanced email security!**
