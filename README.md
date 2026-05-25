# FinoraAI - Futuristic AI Financial Workspace

FinoraAI is a futuristic, lightweight AI financial desktop-style workspace designed for expense tracking, real-time budgeting evaluation, math computations, and Wikipedia lookup. Powered by a local React + TypeScript + Vite + TailwindCSS stack and backed by the Google Gemini API, it provides a premium interactive agent loop with manual tool calling capabilities.

---

## 🚀 Key Features

* **Manual Tool Calling Agent**: Manages a secure loop to execute local JS functions:
  1. `fetchCurrentTime()`: Live system clock readings.
  2. `wikiSearch(query)`: Live REST lookup to fetch summaries on financial assets (e.g. Bitcoin), terms, and entities.
  3. `solveMath(expression)`: Sanitized safe mathematical evaluation.
  4. `analyzeBudget(income, expenses)`: Visual financial ratio parser with recommendations.
* **Premium Cyberpunk Dashboard**:
  * Glassmorphism cards showing revenue flow, outflow, remaining net, and limits.
  * SVG radial budget utilization health meter.
  * Reactive local storage transaction ledger (with additions, removals, and indicators).
* **Immersive Interactive Chat Console**:
  * Formatted markdown bubble streams, code snippets, calculations, and tables.
  * Diagnostic console logs displaying running agents and intermediate tool parameters.
  * Floating quick action pills.
  * Copy-to-clipboard buttons and persistent message states.

---

## 🛠️ Tech Stack

* **Front-End Core**: React 18, TypeScript 5, Vite 5
* **Aesthetics & Styles**: Tailwind CSS 3, Lucide Icons, Custom Webkit overlays
* **AI Orchestrator**: `@google/generative-ai` (Google Generative AI SDK)
* **Markdown Processor**: `react-markdown`

---

## 📁 Suggested Folder Structure

```
FinoraAI/
├── .env.example              # Env template for LLM Key
├── index.html                # Immersive Shell with Custom Fonts
├── package.json              # Direct React dependencies & build scripts
├── postcss.config.js         # PostCSS integrations
├── tailwind.config.js        # Theme extended palettes (emerald/cyan) and glowing animations
├── tsconfig.json             # Core strict TypeScript configurations
├── vite.config.ts            # Vite compile settings
└── src/
    ├── App.tsx               # Root State controller (Chat, Budget ledgers)
    ├── index.css             # Main styling, backdrop blur, custom scrollbar
    ├── main.tsx              # React mounting root
    ├── components/
    │   ├── ChatPanel.tsx     # Chat logs, quick pills, copy buttons, console diagnostics
    │   ├── FinanceDashboard.tsx # Budget cards, SVG gauge meter, addition form, ledger list
    │   └── Sidebar.tsx       # Collapsible navigation, key management, memory cleanup
    ├── hooks/
    │   └── useLocalStorage.ts # State synchronization hook
    ├── services/
    │   └── gemini.ts         # Agent orchestrator, system instructions, tool execution flow
    ├── tools/
    │   └── financeTools.ts   # Core Tool scripts (Clock, Wikipedia, Math, Budget analyses)
    └── types/
        └── index.ts          # Unified TS models
```

---

## ⚙️ Setup & Installation

### 1. Prerequisite
Ensure you have **Node.js** (v18+) and **npm** installed on your system.

### 2. Configure Environment Variables
Create a local `.env` file in the project root:
```bash
cp .env.example .env
```
Open `.env` and fill in your Gemini API key:
```env
VITE_GEMINI_API_KEY=your_actual_gemini_api_key_here
```
> **Note**: You can also paste your API key directly inside the app's Sidebar if you do not want to configure a local `.env` file!

### 3. Install Dependencies
Run the standard installer to fetch packages:
```bash
npm install
```

### 4. Boot Up Development Server
Run the dev task to start the server:
```bash
npm run dev
```
Open your browser and navigate to the local address displayed (usually `http://localhost:5173`).

---

## 🤖 Inside the Agent Tool Calling Workflow

1. **User input**: User triggers a prompt like *"Solve (450 * 12) + (130 / 2)"*.
2. **Intent Analysis**: Gemini receives the prompt. Guided by our strict system instructions, it detects that a tool is required.
3. **Intent Output**: The LLM bypasses conversational text and returns a specific JSON format:
   ```json
   {"tool": "solveMath", "arguments": {"expression": "(450 * 12) + (130 / 2)"}}
   ```
4. **Execution**: The local frontend service extracts the JSON using a regex parser, executes the secure javascript solver in `src/tools/financeTools.ts`, and retrieves the answer `5465`.
5. **Synthesis Turn**: The service automatically sends the answer back to Gemini behind the scenes:
   ```
   Tool [solveMath] returned the following result: 5465. Use this result to formulate your final user-facing response.
   ```
6. **Final Presentation**: Gemini integrates the factual number and outputs a friendly, informative, visual markdown reply to the user.
