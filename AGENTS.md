# CardPulse AI — Developer & Agent Instructions (AGENTS.md)

This document provides context, architectural directives, and coding conventions for AI Coding Agents and developers iterating on **CardPulse AI** in Antigravity IDE or similar AI coding environments.

---

## 🏗️ Architecture & Project Structure

CardPulse AI is a full-stack Node.js + Express + React SPA application bundled via Vite and `esbuild`.

```
├── server.ts               # Express server entry point (handles /api/extract, /api/chat, /api/health)
├── config.json             # Centralized AI model names, providers & rate limit config
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Primary dashboard orchestrator (Vault, Header, Multi-Card selection)
│   ├── types.ts            # Global TypeScript interfaces (AnalyticalDashboardData, VaultDocument, etc.)
│   ├── data/
│   │   └── samples.ts      # Initial statement samples (SBI Card, Nexus Quantum)
│   └── components/
│       ├── SummaryStats.tsx     # High-level financial metric cards
│       ├── VisualCore.tsx       # Recharts category pie charts & forecast curves
│       ├── TransactionGrid.tsx  # Interactive transaction table with filtering & currency tags
│       └── PredictiveCore.tsx   # Anomaly alerts, subscription leak detector & Aura AI Assistant
├── Dockerfile              # Production multi-stage Docker build container
├── package.json            # Build scripts & npm dependencies
└── .env.example            # Environment variables manifest
```

---

## ⚙️ Key Technical Directives

1. **Full-Stack Express + Vite Integration**:
   - In development mode (`NODE_ENV !== 'production'`), `server.ts` uses Vite middleware for Hot Module Reloading.
   - In production mode, static files are served from `/dist` and handled via `express.static`.
   - Build step (`npm run build`) uses `vite build` for client assets and `esbuild` to compile `server.ts` to `dist/server.cjs`.

2. **Multi-Provider LLM Gateway (`config.json`)**:
   - Model names and provider metadata are decoupled into `config.json`.
   - Provider resolution order in `server.ts`:
     1. **Gemini** (`GEMINI_API_KEY`) → `gemini-2.5-flash`
     2. **Groq** (`GROQ_API_KEY`) → `llama-3.2-11b-vision-preview` (OCR) & `llama-3.3-70b-versatile` (Chat)
     3. **Ollama** (`OLLAMA_BASE_URL`) → `llama3.2-vision` (OCR) & `llama3.2` (Chat)
     4. **Demo Mode** → Fallback static sample statement
   - Keys are strictly server-side and must never be prefixed with `VITE_` or sent to the browser.

3. **Multi-Currency & Bank Identity Logic**:
   - Bank logos are rendered via standard SVG components in `BankLogo` (`sbi`, `chase`, `amex`, `nexus`, `solar`, `specter`).
   - Currency conversions (USD to INR or vice versa) are aggregated centrally in `getCombinedPortfolioData()` in `App.tsx` using live exchange rates.

4. **Persistence Strategy**:
   - Statement vault metadata and parsed documents are stored in browser `localStorage` under `cardpulse_vault_v3`.
   - Users can add, select, deselect, or permanently delete statements at any time.

---

## 🚀 Common Command Reference

- **Run Dev Server**: `npm run dev` (starts Express + Vite on port 3000)
- **Type Check**: `npm run lint` (`tsc --noEmit`)
- **Build Production Bundle**: `npm run build`
- **Run Production Server**: `npm run start`
