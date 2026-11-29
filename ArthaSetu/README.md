# ArthaSetu — Connecting People with Financial Clarity

ArthaSetu is a browser-based, offline-first business and bookkeeping assistant designed for street vendors and small shopkeepers. This package is built around the supplied ArthaSetu HTML page and its five-tab interface.

## Live Demo

**Try ArthaSetu here:** https://arthasetu-v66h.netlify.app

**Source code:** https://github.com/drushya-mr/ArthaSetu

## Run the project

1. Extract `ArthaSetu_Final.zip`.
2. Open `index.html` in a modern browser (Chrome or Edge recommended).
3. No installation, build step, server, API key, or internet connection is required for the core application.

For local development, you may also serve this folder with any static file server. Keep the relative `css/` and `js/` folders beside `index.html`.

## Main areas

- **Home:** voice and typed commands, quick examples, daily sales/expenses/profit/outstanding-credit KPIs, profit goal, seven-day chart, recent transactions, sample data and undo.
- **Ledger:** searchable-by-filter transaction history and deletion.
- **Customer Credit (Khaata):** customer balances and repayment recording.
- **Inventory:** add items, adjust quantities, delete items and low-stock warnings.
- **Reports:** Today / This Week / This Month summaries and browser print / Save as PDF.

## Example commands

- `500 sales`
- `200 expenses`
- `Ramesh gave 100` (credit if phrased as a loan / credit; customer name is requested when missing)
- `20 kg tomatoes brought`
- `How much tomato is left?`

Voice input uses the browser Web Speech API when available. Browser support and microphone permission vary; the typed command field is always available as a fallback. Speech recognition may require an internet connection depending on the browser's speech service, while the bookkeeping and inventory data are stored locally in the browser.

## Data and privacy

- Transactions and inventory are stored in the browser's `localStorage` on the device.
- Clearing browser site data or using a different browser/profile can remove or separate saved records.
- This is a client-side prototype; it does not sync data across devices or provide user accounts / cloud backups.
- Do not use sample data as real financial records.

## Project structure

```text
ArthaSetu/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── lexicon.js
│   ├── parser.js
│   ├── inventory.js
│   ├── reports.js
│   ├── ledger.js
│   ├── voice.js
│   └── ui.js
├── docs/
│   └── TESTING.md
├── .gitignore
└── LICENSE
```

## Notes for evaluators

The project is dependency-free and can be run by opening `index.html`. Use the demo chips or type commands to test transaction entry. Test voice input in a browser that supports speech recognition and grant microphone permission. The app stores its demo and user data locally in the browser.

## Hackathon context

ArthaSetu — A simple bridge between business and accounting. The page footer in the supplied design references the Scaler × Flow Hackathon theme: Livelihoods & Small Business.

## Run with Docker
    docker compose up --build
Then open http://localhost:3000 (Chrome or Edge recommended for voice input). No API keys or .env file are needed; data is stored in the browser's localStorage.

## Language and voice notes
- The Kannada / English switch translates the interface (js/i18n.js). Spoken and written replies follow the selected language.
- Choose the language you will speak: the microphone listens in Kannada (kn-IN) or English (en-IN), and Kannada recognition needs Chrome and internet.
- Unclear commands trigger a question (sale, expense, credit or payment received). "Loan from <name>" asks which direction it is.
- Customer names are matched in the script they were saved in (Kannada vs English spelling are not linked yet).
