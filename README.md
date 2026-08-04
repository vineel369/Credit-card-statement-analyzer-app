# CardPulse AI 💳⚡
> **Intelligent Credit Card Statement Analyzer & Multi-Card Financial Telemetry Radar**

CardPulse AI is a full-stack financial telemetry dashboard designed to extract, analyze, and aggregate credit card statements from major banks (SBI Card, Chase, American Express, Capital One, and custom issuers). Built with React, Express, Vite, and an OpenAI-compatible LLM Gateway supporting Google Gemini 3.5 Flash, Groq, and local Ollama instances, CardPulse AI transforms PDF and image statements into real-time interactive insights.

---

## ✨ Key Features

- **🛡️ Local PyMuPDF PDF Extraction & PII Guardrails**: Uses Python's PyMuPDF (`fitz`) to extract text and tabular transaction structures locally on your machine in <100ms. Zero raw PDF bytes or document images are transmitted to cloud APIs.
- **🔒 100% PII Redaction Pipeline**: Automatically scrubs credit card numbers (`XXXX-XXXX-XXXX-XX29`), GSTIN, PAN, emails, phone numbers, addresses, and full cardholder names (`[NAME REDACTED]`) before cloud LLM transmission.
- **👁️ Interactive Browser Privacy Audit Inspector**: Click on the `🛡️ PII Guardrails Active 👁️` header badge to open a live inspector modal showing the exact scrubbed text and table structure sent to the LLM.
- **⚡ Exponential Backoff & 503 Cloud Surge Resilience**: Built-in 3-attempt exponential retry logic handles Google AI Studio 503 (Unavailable / Overloaded) and 429 (Rate Limit) spikes seamlessly without crashing.
- **📅 Statement Closing Date Priority**: Intelligently parses statement closing dates over cycle start dates (e.g., `14 Dec 2023 - 13 Jan 2024` → `Jan 2024`).
- **⚙️ Configurable AI Gateway (`config.json`)**: Centralized AI provider configuration to switch models across Gemini 3.5 Flash, Groq (Llama 3.2 Vision / Llama 3.3 70B), and local Ollama without touching code.
- **🏦 Realistic Bank Identity & Logos**: SVG logos for SBI Card, Chase, AMEX, and custom card issuers.
- **📁 Multi-Card Statement Vault**: Upload, store, toggle, or permanently manage multiple PDF/image statements in client-side persistent vault storage.
- **💱 Unified Multi-Currency Portfolio**: Automatically converts USD statements to INR using live exchange rates for combined portfolio analytics.
- **📊 Interactive Visual Core**: Category spending breakdowns, forecasted expenditure curves, and complete searchable transaction ledgers with currency tags.
- **🚨 Anomaly & Leak Detection**: Identifies unexpected price spikes, unusual merchant activity, and recurring subscription traps.
- **🤖 Aura AI Financial Assistant**: Chat with an AI assistant equipped with context from your selected credit card statements.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Tailwind CSS v4, Lucide Icons, Recharts, Motion (Framer Motion).
- **Backend**: Node.js v22, Express, `esbuild`, `tsx`.
- **Local Document Engine**: Python 3.11 + PyMuPDF (`fitz`) sidecar script (`scripts/parse_statement.py`).
- **AI Engine**: `@google/genai` (Gemini 3.5 Flash free-tier model) + OpenAI Gateway fallback for Groq & Ollama with auto-retry resilience.
- **Test Suite**: Vitest (22 unit & PII evaluation tests).

---

## 🌐 Open-Source Alternatives to Gemini 3.5 Flash

If you prefer open-weights / open-source models (for local deployment via Ollama or fast cloud inference via Groq), here are the top alternatives comparable to **Gemini 3.5 Flash** for vision/multimodal OCR & structured JSON output:

| Model | Open Source / Weights | Provider / Gateway | Best Use Case |
| :--- | :--- | :--- | :--- |
| **Llama 3.2 11B / 90B Vision** | Meta (Open Weights) | Groq Cloud / Ollama | Multimodal document parsing, receipt & statement OCR |
| **Qwen2.5-VL (7B / 72B)** | Alibaba Cloud (Open Source) | Ollama / vLLM / HuggingFace | High-accuracy document parsing, tabular & statement extraction |
| **DeepSeek-R1 / DeepSeek-V3** | DeepSeek (Open Weights) | Groq Cloud / Ollama | Complex financial reasoning, anomaly detection & subscription analysis |
| **Mistral Pixtral 12B** | Mistral AI (Apache 2.0) | Ollama / vLLM | Lightweight fast multimodal vision & structured extraction |

---

## 🎛️ AI Provider & Model Configuration (`config.json`)

All model names, providers, and rate limits are defined in `/config.json`. You can easily swap model names per provider without changing any backend code:

```json
{
  "providers": {
    "gemini": {
      "name": "Google Gemini AI Studio",
      "extractionModel": "gemini-3.5-flash",
      "chatModel": "gemini-3.5-flash",
      "fallbackModels": ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"],
      "freeTier": true,
      "limits": "15 RPM / 1,500 RPD (Google AI Studio Free Tier)"
    },
    "groq": {
      "name": "Groq Cloud LPU Gateway",
      "extractionModel": "llama-3.2-11b-vision-preview",
      "chatModel": "llama-3.3-70b-versatile",
      "freeTier": true,
      "limits": "30 RPM / 14,400 RPD (Groq Free Tier)"
    },
    "ollama": {
      "name": "Ollama Local Engine",
      "defaultBaseUrl": "http://localhost:11434",
      "extractionModel": "llama3.2-vision",
      "chatModel": "llama3.2",
      "freeTier": true,
      "limits": "Unlimited (Local Hardware Execution)"
    }
  }
}
```

## 🚀 Quick Start (Local Development)

### Prerequisites

- **Node.js**: v20 or later
- **npm**: v10 or later
- **Python**: 3.9+ (with `pymupdf` installed for local PDF parsing & PII redaction)
- **Google Gemini API Key**: Obtain a free API key from [Google AI Studio](https://aistudio.google.com)

### Installation & Run

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/vineel369/Credit-card-statement-analyzer-app.git
   cd Credit-card-statement-analyzer-app
   ```

2. **Install Node & Python Dependencies**:
   ```bash
   npm install
   pip install pymupdf
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory (or copy `.env.example`):
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   PORT=3000
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

5. **Run Evaluation & Test Suite**:
   ```bash
   npm run test          # Run all 22 Vitest evaluation & PII tests
   npm run test:smoke    # Run fast smoke tests
   ```

---

## 🐳 Docker Deployment

CardPulse AI comes with a multi-stage `Dockerfile` ready for containerized execution locally or on cloud providers (Cloud Run, AWS ECS, DigitalOcean App Platform).

### Build Docker Image

```bash
docker build -t cardpulse-ai .
```

### Run Docker Container

```bash
docker run -d \
  -p 3000:3000 \
  -e GEMINI_API_KEY="your_actual_gemini_api_key_here" \
  --name cardpulse-app \
  cardpulse-ai
```

Access the application at `http://localhost:3000`.

---

## 💻 Working in Antigravity IDE

This repository is structured for compatibility with Antigravity IDE and AI Coding Agents:
- Full project guidelines and system context are maintained in [`AGENTS.md`](./AGENTS.md).
- Both single-stage and multi-stage Express + Vite build scripts are pre-configured.
- Type definitions and server routes are clearly separated under `/src` and `/server.ts`.

---

## 📄 License

MIT License. Designed for personal financial telemetry and privacy-focused analysis.
