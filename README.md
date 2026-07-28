<div align="center">

# 🧪 LabMate AI

### *Stop Memorizing. Start Mastering.*

**The AI-powered lab exam preparation platform that transforms static lab manuals into interactive, gamified practice sessions.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Groq AI](https://img.shields.io/badge/Groq-AI_Powered-F55036?style=for-the-badge)](https://groq.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000?style=for-the-badge&logo=vercel)](https://labmateai.vercel.app)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

[🚀 Live Demo](https://labmateai.vercel.app) · [📖 Documentation](#-features) · [🐛 Report Bug](https://github.com/Adhilekshmi-cloud/labmateai/issues)

---

</div>

## 🎯 The Problem

Engineering students spend hours **memorizing lab programs** before exams — reading code line by line, hoping it sticks. Traditional study methods fail because:

- 📖 Passive reading doesn't build **active recall**
- 🧠 No structured way to train **code reconstruction from memory**
- ⏰ Last-minute cramming leads to **poor retention**
- 🎤 Viva preparation is **unstructured and anxiety-inducing**

## 💡 The Solution

**LabMate AI** is a *"Duolingo for Lab Exams"* — it takes your lab manual PDF and transforms it into **8 interactive practice modes** powered by AI. Upload once, practice everywhere.

---

## ✨ Features

### 📄 AI-Powered PDF Extraction
Upload any lab manual PDF and Groq AI (LLaMA 3.3 70B) automatically extracts:
- Experiment titles, aims, and algorithms
- Complete program code
- Step-by-step procedures
- Hardware components (for Arduino/embedded labs)

### 🧠 8 Interactive Practice Modes

| Mode | Description | Skill Trained |
|------|-------------|---------------|
| ✏️ **Fill-in-the-Blank** | Complete missing syntax in code | Syntax recall |
| 🔧 **Code Reconstruction** | Arrange shuffled code blocks in order | Structural memory |
| 🐛 **Debug Trainer** | Find and fix intentional bugs | Debugging speed |
| 🎤 **Viva Prep** | Flashcard Q&A with confidence tracking | Oral exam readiness |
| 🔌 **Hardware Trainer** | Match circuit connections interactively | Hardware wiring |
| 📋 **Night Before Exam** | Condensed memory skeletons & key points | Rapid revision |
| ⏱️ **Exam Simulation** | Timed mock exams with scoring | Test readiness |
| 📊 **Progress Dashboard** | Track accuracy, streaks, and activity | Self-awareness |

### 🎮 Gamification
- 🔥 **Streak tracking** — maintain daily practice streaks
- 🎉 **Confetti celebrations** — reward correct answers
- ⚡ **XP system** — earn points for every practice session
- 📈 **Accuracy rings** — visualize your progress per experiment

### 🎨 Premium Design
- Dark theme with glassmorphism and gradient accents
- Smooth Framer Motion animations throughout
- Fully responsive — works on desktop, tablet, and mobile
- Custom favicon and polished UI components

---

## 🏗️ Architecture

```
labmateai/
├── app/
│   ├── api/extract/       # Groq AI extraction API route
│   ├── dashboard/         # Progress tracking dashboard
│   ├── exam/              # Timed exam simulation
│   ├── experiments/       # Experiment browser with filters
│   ├── hardware/          # Circuit connection trainer
│   ├── practice/          # Fill-blank, Reconstruction, Debug
│   ├── revision/          # Night-before-exam mode
│   ├── upload/            # PDF upload with AI processing
│   ├── viva/              # Flashcard viva preparation
│   ├── layout.js          # Root layout with providers
│   ├── page.js            # Landing page
│   └── not-found.js       # Custom 404 page
├── components/
│   ├── Gamification.js    # Streak badges, confetti, XP
│   ├── Navbar.js          # Responsive navigation bar
│   ├── Providers.js       # Context wrapper
│   └── UIComponents.js    # Reusable UI components
├── lib/
│   ├── context.js         # Global state management
│   └── data.js            # Demo experiment database
└── .env.local             # Groq API key (server-side)
```

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Frontend** | React 19, Framer Motion |
| **Styling** | Tailwind CSS 4, Custom CSS variables |
| **AI Engine** | Groq AI (LLaMA 3.3 70B Versatile) |
| **PDF Parsing** | pdfjs-dist (server-side) |
| **Deployment** | Vercel (Edge Network) |
| **Icons** | Lucide React, React Icons |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ installed
- **Groq API Key** (free at [console.groq.com/keys](https://console.groq.com/keys))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Adhilekshmi-cloud/labmateai.git
cd labmateai

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.local.example .env.local
# Add your Groq API key to .env.local

# 4. Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# Get your free key at https://console.groq.com/keys
GROQ_API_KEY=your_groq_api_key_here
```

### Deployment

The app is optimized for **Vercel** deployment:

```bash
# Deploy to Vercel
npx vercel --prod
```

> **Important:** Add your `GROQ_API_KEY` to Vercel Environment Variables in the project settings.

---

## 📸 Screenshots

### 🏠 Landing Page
> Premium dark-themed landing with gradient accents and animated statistics

### ✏️ Practice Mode — Fill-in-the-Blank
> Interactive code completion with difficulty levels, hints, and instant validation

### 🔧 Code Reconstruction
> Drag-and-drop shuffled code blocks to rebuild programs from memory

### 🐛 Debug Trainer
> Find intentional bugs in code — trains real debugging speed

### 📊 Dashboard
> Track your accuracy, streaks, recent activity, and per-experiment progress

### ⏱️ Exam Simulation
> Timed mock exams with random questions and detailed scoring

---

## 🔄 How It Works

```mermaid
graph LR
    A[📄 Upload PDF] --> B[🤖 Groq AI]
    B --> C[📊 Extract Experiments]
    C --> D[✏️ Generate Exercises]
    D --> E[🧠 Fill-in-Blank]
    D --> F[🔧 Code Reconstruction]
    D --> G[🐛 Debug Challenges]
    D --> H[🎤 Viva Questions]
    D --> I[📋 Memory Skeletons]
```

1. **Upload** — Drop your lab manual PDF
2. **Extract** — AI reads and identifies all experiments
3. **Generate** — Creates exercises, bugs, viva questions, and memory aids
4. **Practice** — 8 interactive modes to master every experiment
5. **Track** — Dashboard shows your progress and weak areas

---

## 🧪 Supported Lab Domains

| Domain | Languages | Example Experiments |
|--------|-----------|-------------------|
| **Programming** | C, Python, Java | Sorting, Searching, Data Structures |
| **Embedded Systems** | Arduino/C++ | LED Blink, Sensor Interfacing |
| **Data Science** | Python | ML algorithms, Data Visualization |
| **Web Development** | HTML/CSS/JS | DOM Manipulation, API Integration |

> LabMate AI works with **any programming lab manual** — the AI adapts to your specific curriculum.

---

## 🗺️ Roadmap

- [x] PDF upload and AI extraction
- [x] 8 interactive practice modes
- [x] Gamification (streaks, XP, confetti)
- [x] Progress dashboard
- [x] Responsive design
- [x] Vercel deployment
- [ ] User authentication (Supabase)
- [ ] Persistent progress across sessions
- [ ] Adaptive difficulty based on performance
- [ ] Wokwi API for live circuit simulation
- [ ] Multi-language support
- [ ] Collaborative study rooms

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Groq** — Ultra-fast AI inference for real-time lab manual processing
- **Next.js** — The React framework for production
- **Framer Motion** — Beautiful animations that make the UI feel alive
- **Vercel** — Seamless deployment and edge network

---

<div align="center">

**Built with ❤️ for engineering students who deserve better exam prep.**

⭐ **Star this repo** if LabMate AI helped you ace your lab exams!

[🚀 Try LabMate AI Now](https://labmateai.vercel.app)

</div>
