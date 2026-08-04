# CardPulse AI — Developer & Agent Instructions (AGENTS.md)

This document provides context, architectural directives, and coding conventions for AI Coding Agents and developers iterating on **CardPulse AI** in Antigravity IDE or similar AI coding environments.

---

## 🏗️ Architecture & Project Structure

CardPulse AI is a full-stack Node.js + Express + React SPA application bundled via Vite and `esbuild`.

```
├── server.ts               # Express server entry point (handles /api/extract, /api/chat, /api/health, Gemini 503 retries)
├── config.json             # Centralized AI model names, providers & rate limit config
├── scripts/
│   └── parse_statement.py  # Local PyMuPDF (fitz) text & tabular document parsing & PII redaction sidecar
├── tests/
│   ├── smoke.test.ts       # React component & asset smoke test suite
│   └── pii.test.ts         # PII redaction, date logic & PyMuPDF evaluation test suite
├── src/
│   ├── main.tsx            # React entry point
│   ├── App.tsx             # Primary dashboard orchestrator (Vault, Header, Privacy Inspector, Multi-Card selection)
│   ├── index.css           # Tailwind CSS v4 design tokens, glassmorphism & dark obsidian theme
│   ├── types.ts            # Global TypeScript interfaces (AnalyticalDashboardData, VaultDocument, etc.)
│   ├── utils/
│   │   └── pii.ts          # PII Regex Redactor (sanitizePII) & Statement Date parser (extractMonthYear)
│   ├── data/
│   │   └── samples.ts      # Initial statement samples (SBI Card, Nexus Quantum)
│   └── components/
│       ├── SummaryStats.tsx     # High-level financial metric cards
│       ├── VisualCore.tsx       # Recharts category pie charts & forecast curves
│       ├── TransactionGrid.tsx  # Interactive transaction table with filtering & currency tags
│       └── PredictiveCore.tsx   # Anomaly alerts, subscription leak detector & Aura AI Assistant
├── vite.config.ts          # Vite SPA & dev server configuration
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

2. **Local PyMuPDF PDF Parsing & 100% PII Guardrails**:
   - PDF statements are parsed locally on the machine via `scripts/parse_statement.py` using PyMuPDF (`fitz`) and `page.find_tables()`.
   - Zero raw PDF bytes or images leave the local machine.
   - `sanitizePII()` redacts 13-16 digit card numbers (`XXXX-XXXX-XXXX-XX29`), GSTIN, PAN, emails, phone numbers, addresses, and full cardholder names (`[NAME REDACTED]`).
   - Outbound sanitized payloads can be inspected live in the browser via the `🛡️ PII Guardrails Active 👁️` header button.

3. **Multi-Provider LLM Gateway (`config.json`) & 503 Retry Resilience**:
   - Model names and provider metadata are decoupled into `config.json`.
   - Provider resolution order in `server.ts`:
     1. **Gemini** (`GEMINI_API_KEY`) → `gemini-3.5-flash`
     2. **Groq** (`GROQ_API_KEY`) → `llama-3.2-11b-vision-preview` (OCR) & `llama-3.3-70b-versatile` (Chat)
     3. **Ollama** (`OLLAMA_BASE_URL`) → `llama3.2-vision` (OCR) & `llama3.2` (Chat)
     4. **Demo Mode** → Fallback static sample statement
   - `generateGeminiWithRetry()` wraps LLM API calls with 3-attempt exponential backoff for Google AI Studio 503 (Overloaded) and 429 (Rate Limit) spikes.

4. **Multi-Currency & Bank Identity Logic**:
   - Bank logos are rendered via standard SVG components in `BankLogo` (`sbi`, `chase`, `amex`, `nexus`, `solar`, `specter`).
   - Currency conversions (USD to INR or vice versa) are aggregated centrally in `getCombinedPortfolioData()` in `App.tsx` using live exchange rates.

5. **Persistence Strategy**:
   - Statement vault metadata and parsed documents are stored in browser `localStorage` under `cardpulse_vault_v3`.
   - Empty vault states persist cleanly across browser refreshes with a single-click "Restore Sample Statements" option.

---

## 🚀 Common Command Reference

- **Run Dev Server**: `npm run dev` (starts Express + Vite on port 3000)
- **Run Full Test Suite**: `npm run test` (runs all 22 Vitest evaluation tests)
- **Run Smoke Tests**: `npm run test:smoke`
- **Type Check**: `npm run lint` (`tsc --noEmit`)
- **Build Production Bundle**: `npm run build`
- **Run Production Server**: `npm run start`
