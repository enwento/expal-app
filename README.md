# Expal – Smart Expense Manager

A comprehensive AI-powered expense management app built with React, TypeScript, Vite, and Gemini AI.

## Features

- 🤖 **AI Categorization** – Auto-categorize expenses using Gemini AI
- 🎙️ **Voice Input** – Add expenses hands-free
- 📸 **Receipt Scanner** – Scan receipts with your camera or upload images
- 📊 **Spending Analysis** – AI-powered weekly spending breakdown
- 👻 **Ghost Subscription Detector** – Find forgotten recurring charges
- 🪞 **Spending Doppelganger** – Discover your spending persona
- 💬 **Bank Alert Parser** – Parse SMS/bank alerts automatically
- 💱 **Currency Converter** – Quick multi-currency conversion
- 🎯 **Savings Goals** – Track progress toward financial goals
- 📋 **Envelope Budgeting** – Allocate budgets by category
- 🌙 **Dark Mode** – Easy on the eyes

---

## Local Development

### Prerequisites
- Node.js 18+

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/YOUR_USERNAME/expal.git
   cd expal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your Gemini API key**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and set VITE_GEMINI_API_KEY=your_key_here
   ```
   Get a free API key at: https://aistudio.google.com/app/apikey

4. **Run the app**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

---

## Deploy to Vercel

### Option 1: One-click via Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Add environment variable: `VITE_GEMINI_API_KEY` = your key
5. Click **Deploy**

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
# Follow the prompts, set VITE_GEMINI_API_KEY in Vercel dashboard
```

---

## Project Structure

```
expal/
├── src/
│   ├── components/
│   │   ├── ui/          # Base UI components (Button, Card, Input, etc.)
│   │   ├── SmartInput.tsx
│   │   ├── VoiceInput.tsx
│   │   ├── ReceiptScanner.tsx
│   │   ├── SpendingAnalysis.tsx
│   │   ├── GhostSubscriptionDetector.tsx
│   │   ├── SpendingDoppelganger.tsx
│   │   ├── BankAlertParser.tsx
│   │   ├── EnvelopeBudgeting.tsx
│   │   ├── CurrencyConverter.tsx
│   │   ├── SavingsGoals.tsx
│   │   ├── SpendingPrediction.tsx
│   │   ├── TodaysSpending.tsx
│   │   ├── ExpenseChart.tsx
│   │   └── LineChart.tsx
│   ├── services/
│   │   └── geminiService.ts   # All Gemini AI API calls
│   ├── lib/
│   │   └── utils.ts
│   ├── types.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── .env.example
```

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Recharts** (charts)
- **Radix UI** (accessible primitives)
- **Google Gemini AI** (`gemini-1.5-flash`)
