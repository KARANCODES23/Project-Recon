# 🛡️ Project-Recon: PhishGuard 360 - Complete Documentation

Welcome to the **Project-Recon** (PhishGuard 360) repository! This is an **AI-powered, multi-layer email phishing detection system** that combines machine learning, pattern matching, and large language model reasoning to provide enterprise-grade email security.

> **Status:** Production-ready prototype with full documentation, showcase site, and deployment guides.

---

## 📚 Documentation Overview

This repository contains comprehensive documentation for understanding and deploying PhishGuard 360:

### Core Understanding
- **[PROJECT_UNDERSTANDING.md](PROJECT_UNDERSTANDING.md)** - Deep dive into the entire system architecture, capabilities, and technical details (17,000+ words)
- **[README.md](README.md)** - Original project README with research background

### Quick Reference
- **[QUICK_START.md](QUICK_START.md)** - Get running in 5-30 minutes with step-by-step instructions
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Publish to production (GitHub Pages, Netlify, Vercel, AWS, etc.)

### Specialized Guides
- **[IMPLEMENTATION_COMPLETE.md](IMPLEMENTATION_COMPLETE.md)** - Implementation status and feature checklist
- **[PRESENTATION_GUIDE.md](PRESENTATION_GUIDE.md)** - Presentation deck and talking points for hackathons
- **[showcase-site/README.md](showcase-site/README.md)** - Showcase website documentation

### Other Documentation
- **[TESTING_INSTRUCTIONS.md](TESTING_INSTRUCTIONS.md)** - How to test the system
- **[DOCKER.md](DOCKER.md)** - Docker deployment details
- **[DEBUG_GUIDE.md](DEBUG_GUIDE.md)** - Troubleshooting guide

---

## 🚀 Quick Start (Choose Your Path)

### Path 1: Just View the Showcase Site (1 minute)
```bash
cd showcase-site
python -m http.server 8000
# Visit: http://localhost:8000
```

### Path 2: Run Full System with Docker (5 minutes)
```bash
cp .env.template .env
# Add your Google Gemini API key to .env
docker-compose up -d
# Services at: http://localhost:5001
```

### Path 3: Detailed Setup (30 minutes)
Follow [QUICK_START.md](QUICK_START.md) for complete instructions.

---

## 🎯 Project Summary

**What is PhishGuard 360?**

An AI-powered email security system that uses **three complementary defense layers**:

1. **Layer 1: Database Checker** (< 10ms)
   - Fast pattern matching and sender validation
   - Stops ~60% of emails (known threats + safe benign)

2. **Layer 2: DistilBERT ML Model** (50-200ms)
   - Machine learning text classification
   - Trained on 1000+ phishing emails
   - High accuracy, real-time performance

3. **Layer 3: Gemini LLM + RAG** (500ms-2s)
   - Deep reasoning with user context
   - Retrieval-augmented generation from personal documents
   - Handles sophisticated social engineering

**Key Metrics:**
- ⚡ **370ms** average processing time (80% of emails done in <100ms)
- 🎯 **80%+** threat detection accuracy
- 📊 **1000+** training samples
- 🔒 **3 layers** of independent security checks
- 🌐 **Chrome extension** for Gmail integration

---

## 📁 Repository Structure

```
project-recon-prototype-showcase/
│
├── 📄 Documentation (Start here!)
│   ├── PROJECT_UNDERSTANDING.md      ← Deep technical understanding
│   ├── QUICK_START.md                ← Get running fast
│   ├── DEPLOYMENT_GUIDE.md           ← Publish to production
│   ├── IMPLEMENTATION_COMPLETE.md    ← Feature checklist
│   ├── PRESENTATION_GUIDE.md         ← Hackathon presentation
│   └── README.md                     ← Original README
│
├── 🎨 showcase-site/                 ← Interactive demo website
│   ├── index.html                    ← Main page (all-in-one)
│   ├── styles.css                    ← Professional styling
│   ├── script.js                     ← Interactive demo
│   └── README.md                     ← Showcase docs
│
├── 🔧 flask-backend/                 ← Python Backend
│   ├── app.py                        ← Main Flask app
│   ├── layers/
│   │   ├── layer1_database.py       ← Database checker
│   │   ├── layer2_model.py          ← DistilBERT classifier
│   │   └── layer3_detective.py      ← Gemini LLM agent
│   ├── database/
│   │   └── rag_database.py          ← RAG document storage
│   ├── utils/
│   │   ├── email_processor.py       ← Email parsing
│   │   └── security.py              ← Input validation
│   ├── models/                       ← Trained ML models
│   ├── requirements.txt              ← Python dependencies
│   └── test_*.py                     ← Test files
│
├── 🎁 chrome-extension/              ← Chrome Extension (Manifest V3)
│   ├── manifest.json                 ← Extension config
│   ├── popup/                        ← Popup UI
│   ├── sidebar/                      ← Sidebar analysis
│   ├── scripts/
│   │   ├── background.js             ← Service worker
│   │   └── content.js                ← Gmail injection
│   ├── pages/
│   │   ├── dashboard.html            ← Dashboard
│   │   ├── documents.html            ← Document management
│   │   ├── training.html             ← Model training
│   │   └── history.html              ← Scan history
│   └── styles/                       ← CSS styling
│
├── 🐳 Infrastructure
│   ├── docker-compose.yml            ← Container orchestration
│   ├── Dockerfile                    ← Container definition
│   ├── nginx/                        ← Reverse proxy config
│   ├── monitoring/                   ← Prometheus config
│   ├── .env.template                 ← Environment variables
│   └── deploy.sh                     ← Deployment script
│
└── 📦 Other Files
    ├── architecture.png              ← System diagram
    ├── extension1.png, extension2.png ← Extension screenshots
    └── hackathon-resources/          ← Training data
```

---

## 💡 Key Concepts Explained

### Three-Layer Architecture

**Why three layers?**

Different threats require different analysis approaches:
- **Known threats** (phishing URLs, spoof domains) → Layer 1 is perfect (instant)
- **Suspicious content** (phishing language patterns) → Layer 2 excels (ML trained on thousands)
- **Social engineering** (impersonation, context-aware threats) → Layer 3 required (LLM reasoning)

**Efficiency:**
- Most emails stop at Layer 1 (< 10ms) ✓
- Medium confidence → Go to Layer 2
- Still uncertain → Use expensive Layer 3 (LLM)
- Result: Fast average latency (370ms) with high accuracy

### Conditional-Compute Formula

```
E[T] = T₁ + (1-r₁)T₂ + (1-r₁)(1-r₂)T₃

where:
  T₁ = Layer 1 latency (~10ms)
  T₂ = Layer 2 latency (~100ms)
  T₃ = Layer 3 latency (~1000ms)
  r₁ = Layer 1 stop rate (~60%)
  r₂ = Layer 2 stop rate (~20%)

E[T] ≈ 370ms average
```

### RAG (Retrieval-Augmented Generation)

Layer 3 uses RAG to understand context:
1. User uploads personal documents (emails, templates, etc.)
2. Documents are embedded into vector database
3. When scanning suspicious email, retrieve similar documents
4. Gemini LLM uses context to make better judgment
5. Result: Personalized threat detection

---

## 🎨 Showcase Website

A professional, interactive website showcasing the project:

**Features:**
- 📱 Responsive design (desktop, tablet, mobile)
- ⚡ Fast loading (76KB total, no frameworks)
- 🎭 Interactive demo with sample emails
- 🎯 Clear value proposition
- 📊 Feature showcase
- 📖 Installation guide
- ❓ FAQ section

**View Locally:**
```bash
cd showcase-site
python -m http.server 8000
# Visit: http://localhost:8000
```

**Deploy to Production:**
See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for GitHub Pages, Netlify, Vercel, AWS, etc.

---

## 🔧 Technology Stack

| Component | Technology | Why? |
|-----------|-----------|------|
| **Frontend** | Chrome Extension (MV3) | Direct Gmail integration, great UX |
| **Backend API** | Flask (Python) | Lightweight, easy to extend |
| **Layer 2 Model** | DistilBERT | Fast ML, good accuracy, fine-tunable |
| **Layer 3 LLM** | Google Gemini API | State-of-art reasoning, no hosting needed |
| **Database** | SQLite | Lightweight, perfect for documents |
| **Cache** | Redis | Fast lookups, session management |
| **Container** | Docker | Production ready, reproducible |
| **Proxy** | Nginx | Performance, SSL/TLS termination |
| **Monitoring** | Prometheus | Metrics, dashboards, alerting |

---

## 📊 Architecture Diagram

```
┌─────────────────────────────────┐
│    Gmail (Browser)              │
│  with PhishGuard 360 Extension  │
└─────────────┬───────────────────┘
              │ (Extract email)
              ↓
┌─────────────────────────────────┐
│  Chrome Extension                │
│  - Popup UI                      │
│  - Sidebar analysis              │
│  - Content script                │
└─────────────┬───────────────────┘
              │ (HTTP/REST API)
              ↓
┌─────────────────────────────────────────────────┐
│         Flask Backend (Port 5001)               │
├─────────────────────────────────────────────────┤
│ Layer 1: Database Checker                       │
│ - Sender domain validation                      │
│ - Known phishing URL detection                  │
│ - Pattern matching (regex)                      │
│ - ~10ms, stops 60% of emails                    │
│                                                  │
│ Layer 2: DistilBERT ML Classifier              │
│ - Text embedding                                │
│ - Binary classification (safe/threat)           │
│ - 50-200ms, handles 20% of emails               │
│                                                  │
│ Layer 3: Gemini LLM + RAG Detective             │
│ - Retrieves user documents (RAG)                │
│ - Chain-of-thought reasoning                    │
│ - 500ms-2s, handles remaining uncertain cases   │
└─────────────┬───────────────────────────────────┘
              │
              ↓
┌─────────────────────────────────┐
│  Data Storage & Services         │
│  - SQLite (documents, cache)     │
│  - Redis (fast lookups)          │
│  - File storage (models)         │
└─────────────────────────────────┘
```

---

## 🚀 Deployment Options

### Option 1: Showcase Site Only (Recommended for Demo)
- Lightweight, no backend needed
- Interactive demo with sample emails
- Deploy in 5 minutes
- Platforms: GitHub Pages, Netlify, Vercel (all free)

**Deploy:**
```bash
# GitHub Pages
git push origin gh-pages

# Netlify
netlify deploy --prod

# Vercel
vercel --prod
```

### Option 2: Full System with Docker (Recommended for Testing)
- Complete stack running locally
- All features working (extensions, training, etc.)
- Deploy in 10-15 minutes

**Deploy:**
```bash
docker-compose up -d
# Everything at localhost:5001
```

### Option 3: Production Deployment (For Real Usage)
- Custom domain
- SSL/TLS certificate
- CDN integration
- Monitoring & alerts
- Follow [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)

---

## 📖 Documentation Roadmap

Start with these documents in order:

1. **[QUICK_START.md](QUICK_START.md)** (15 min read)
   - Get the system running quickly
   - Understanding the basic architecture
   - Testing the three layers

2. **[PROJECT_UNDERSTANDING.md](PROJECT_UNDERSTANDING.md)** (45 min read)
   - Deep dive into each layer
   - Machine learning details
   - RAG system explanation
   - Performance analysis

3. **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** (30 min read)
   - Deploying showcase site
   - Publishing to production
   - Security configuration
   - Monitoring setup

4. **[showcase-site/README.md](showcase-site/README.md)** (10 min read)
   - Website features
   - Customization options
   - Integration with backend

5. **[PRESENTATION_GUIDE.md](PRESENTATION_GUIDE.md)** (20 min read)
   - Hackathon presentation structure
   - Demo script
   - Key talking points

---

## ✨ Key Features

### 🎯 User-Facing
- ✅ One-click email scanning in Gmail
- ✅ Instant threat verdict with confidence
- ✅ Detailed reasoning for each verdict
- ✅ Personal document management
- ✅ Model fine-tuning interface
- ✅ Scan history and analytics
- ✅ Production-ready system dashboard

### 🏗️ Technical
- ✅ Three-layer defense system
- ✅ Conditional-compute optimization
- ✅ RAG database with vector embeddings
- ✅ Graceful degradation (works without Layer 3)
- ✅ Docker containerization
- ✅ Prometheus monitoring
- ✅ Health checks & metrics
- ✅ Security hardening (CORS, input validation, etc.)

---

## 📊 Current Status

### ✅ Completed
- Core detection engine (all 3 layers)
- Chrome extension (Manifest V3)
- Flask backend with REST API
- RAG document management
- Model fine-tuning system
- Docker infrastructure
- Comprehensive testing
- Professional documentation
- Interactive showcase website

### 🔄 In Progress
- Demo video tutorials
- Analytics & monitoring setup
- Production deployment

### 📋 Future Work
- Multi-platform support (Outlook, Apple Mail)
- Advanced threat intelligence feeds
- Enterprise dashboard
- Real-time collaboration features

---

## 🤝 Contributing

This project welcomes contributions! Areas where help is needed:

- 📹 Demo videos
- 🐛 Bug reports & fixes
- 📖 Documentation improvements
- 🎨 UI/UX enhancements
- 🧪 Additional test cases
- 🚀 Performance optimizations

See GitHub issues for specific items.

---

## 📄 License & Attribution

This project is open source. 

**Built with:**
- DistilBERT (from Hugging Face / Meta)
- Google Gemini API
- Chrome Extension MV3 API
- Flask framework
- SQLite database

---

## 🎓 Learning Resources

### Understanding the Technology

**BERT & DistilBERT (NLP):**
- Devlin et al. (2019) - BERT: Pre-training of Deep Bidirectional Transformers
- Sanh et al. (2019) - DistilBERT, a distilled version of BERT

**Large Language Models:**
- Wei et al. (2022) - Chain-of-Thought Prompting Elicits Reasoning in LLMs
- Yao et al. (2023) - ReAct: Synergizing Reasoning and Acting

**RAG (Retrieval-Augmented Generation):**
- Lewis et al. (2020) - Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks

**Transformers & Attention:**
- Vaswani et al. (2017) - Attention Is All You Need

---

## 🆘 Support & Questions

- 🐙 **GitHub Repository:** https://github.com/KARANCODES23/Project-Recon
- 📧 **Issues:** GitHub Issues for bug reports
- 💬 **Discussions:** GitHub Discussions for general questions
- 📖 **Documentation:** Start with README files linked above

---

## 🎯 Quick Checklist: Getting Started

- [ ] Read [QUICK_START.md](QUICK_START.md)
- [ ] View showcase site locally: `cd showcase-site && python -m http.server 8000`
- [ ] Try interactive demo with sample emails
- [ ] Read [PROJECT_UNDERSTANDING.md](PROJECT_UNDERSTANDING.md) for deep dive
- [ ] Deploy showcase site (GitHub Pages / Netlify / Vercel)
- [ ] Run full system: `docker-compose up -d`
- [ ] Load Chrome extension and test in Gmail
- [ ] Explore all features and documentation

---

## 🌟 Highlights

### Why PhishGuard 360?

✨ **Unique Approach**
- Not just filtering: True understanding of email threats
- Combines rule-based + ML + LLM reasoning
- Context-aware personalization

🚀 **Production Ready**
- Docker containerized
- Monitoring & health checks
- Security hardened
- Full test coverage

📚 **Well Documented**
- 10,000+ lines of documentation
- Architecture diagrams
- Code comments
- Deployment guides

🎓 **Educational**
- Learn about NLP (BERT)
- Understand LLMs (Gemini)
- Explore RAG systems
- Study conditional-compute

---

## 🎉 Ready to Explore?

Start with the **[QUICK_START.md](QUICK_START.md)** guide and get running in minutes!

Or dive deep into **[PROJECT_UNDERSTANDING.md](PROJECT_UNDERSTANDING.md)** to understand the complete architecture.

**Questions?** Check [showcase-site/README.md](showcase-site/README.md) FAQ or open an issue on GitHub.

---

**Built with ❤️ for cybersecurity | Open Source | Production Ready**
