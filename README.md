# ArthaSetu — Connecting People with Financial Clarity


## 🎥 Demo Video

Watch the ArthaSetu project walkthrough: [Watch Demo on YouTube](https://youtu.be/5XUUU94XXiA?si=83TctUJEK5cTqmFB)

ArthaSetu is a browser-based, offline-first bookkeeping and inventory assistant designed for street vendors and small shopkeepers. It supports Kannada and English interfaces, typed commands, and browser-based voice input where supported.

## Live Demo

**Try ArthaSetu:** https://arthasetu-v66h.netlify.app

**Source code:** https://github.com/drushya-mr/ArthaSetu

## Features

- **Dashboard:** daily sales, expenses, profit, outstanding credit, profit goal, recent activity, and a seven-day chart.
- **Ledger:** view and filter transaction history.
- **Customer Credit (Khaata):** track customer balances and record repayments.
- **Inventory:** add items, adjust quantities, and view low-stock warnings.
- **Reports:** daily, weekly, and monthly summaries with print / Save as PDF.
- **Language support:** Kannada and English interface.
- **Voice and typed commands:** enter common business transactions using natural language; typed input remains available when voice recognition is unsupported.

## Run locally

1. Clone or download this repository.
2. Open the project folder:
   `cd ArthaSetu`
3. Open `index.html` in Chrome or Edge.

No package installation, build step, API key, or backend server is required for the core application. You can also serve the `ArthaSetu/` folder using any static file server.

### Optional Docker run

From the repository root:

```bash
docker compose -f ArthaSetu/docker-compose.yml up --build
```

Then open http://localhost:3000.

## Example commands

- `500 sales`
- `200 expenses`
- `Ramesh gave 100`
- `20 kg tomatoes brought`
- `How much tomato is left?`

Voice input depends on browser support and microphone permission. Speech recognition may require an internet connection depending on the browser's speech service.

## Data and privacy

- Bookkeeping and inventory records are stored locally in the browser using `localStorage`.
- Data is not synchronised across devices and there are no user accounts or cloud backups.
- Clearing browser site data or changing browser profiles may remove or separate saved records.
- Do not use sample data as real financial records.

## Repository structure

```text
ArthaSetu/
├── README.md
├── netlify.toml
└── ArthaSetu/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── app.js
    │   ├── i18n.js
    │   ├── inventory.js
    │   ├── ledger.js
    │   ├── lexicon.js
    │   ├── parser.js
    │   ├── reports.js
    │   ├── ui.js
    │   └── voice.js
    ├── docs/
    │   └── TESTING.md
    ├── Dockerfile
    ├── docker-compose.yml
    ├── .env.example
    ├── .gitignore
    └── LICENSE
```

## Testing

See [ArthaSetu/docs/TESTING.md](ArthaSetu/docs/TESTING.md) for the project's manual testing checklist.

## Hackathon context

ArthaSetu was developed around the **Livelihoods & Small Business** theme referenced in the supplied Scaler × Flow Hackathon design.
