# Legal Discovery Research Agent

An AI-powered legal discovery research tool built with [Tavily](https://tavily.com). Enter a company or entity name and get a comprehensive litigation research report streamed in real time — covering entity profile, adverse news, business operations, litigation history, and case law precedent.

## Getting Started

### 1. Clone and configure environment

```bash
cp .env.sample .env
```

Open `.env` and set your Tavily API key:

```
TAVILY_API_KEY=tvly-your-key-here
```

### 2. Start the backend

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m backend.app
```

The API server starts at **http://localhost:8000**.

### 3. Start the frontend

In a separate terminal:

```bash
cd ui
npm install
npm run dev
```

The UI opens at **http://localhost:5173**.

## Usage

1. Open **http://localhost:5173** in your browser.
2. Enter a party or entity name, or click one of the example queries.
3. Results stream in across five research categories:
   - **Entity Profile** — legal name, industry, NAICS code, employees, revenue, leadership
   - **Adverse News & Legal Actions** — lawsuits, regulatory actions, legal controversies (last 5 years)
   - **Business Operations** — products, services, markets, regulatory oversight
   - **Litigation History** — civil/criminal cases, settlements, enforcement actions, court orders
   - **Case Law & Precedent** — key rulings, industry precedent, appellate decisions, legal theories

## Project Structure

```
├── .env.sample                  # Environment variable template
├── requirements.txt             # Python dependencies
├── backend/
│   ├── app.py                   # FastAPI entry point
│   ├── models.py                # Pydantic request/response models
│   ├── research_tasks.py        # Research category configurations
│   └── streaming/
│       ├── event_handler.py     # Processes Tavily stream events
│       ├── stream_orchestrator.py  # Parallel research orchestration
│       └── tavily_stream.py     # Tavily API streaming client
└── ui/
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    └── src/
        ├── main.tsx             # React entry point
        ├── App.tsx              # Main application component
        ├── types.ts             # TypeScript type definitions
        └── components/
            ├── Header.tsx
            ├── SearchForm.tsx
            ├── ProgressTracker.tsx
            ├── ResultsDashboard.tsx
            ├── CategoryCard.tsx
            ├── CompanyInfo.tsx
            ├── AdverseNews.tsx
            ├── ProductsServices.tsx
            ├── ClaimsHistory.tsx
            ├── LegalPrecedent.tsx
            └── SourcesList.tsx
```

## Environment Variables

| Variable         | Required | Description                                                                 |
| ---------------- | -------- | --------------------------------------------------------------------------- |
| `TAVILY_API_KEY` | Yes      | Your Tavily API key. Can also be passed via the `Authorization` header.     |

## API

### `POST /api/discover/stream`

Streams legal discovery research results as Server-Sent Events (SSE).

**Request body:**

```json
{
  "company_name": "Johnson & Johnson"
}
```

**Response:** `text/event-stream` with real-time research updates per category.
