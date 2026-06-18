# ProductVault — Product Search System

> A full-stack product catalog and search application built with React, TypeScript, Express, and SQLite.

---

## Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Setup and Run Instructions](#setup-and-run-instructions)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Assumptions](#assumptions)
- [AI Tools Note](#ai-tools-note)

---

## Features

| Feature | Description |
|---|---|
| **Live Search** | Real-time debounced (300ms) search as you type |
| **Search Highlighting** | Matched text is bolded in product names and descriptions |
| **Search Suggestions** | Dropdown suggestions appear while typing, filtered by active category |
| **Category Filter** | Narrow results by Electronics, Clothing, Home & Kitchen, Books, Sports |
| **Sort Options** | Sort by price (low/high), name (A-Z / Z-A), or default order |
| **In Stock Filter** | Toggle to show only available products |
| **Stock Overview** | Header dropdown showing live inventory counts by stock status |
| **Deduct Stock** | Dedicated modal to reduce stock with reason tracking |
| **Add Product** | Form with full client-side and server-side validation |
| **Stock Badges** | Color-coded: In Stock (green), Low Stock (amber), Out of Stock (red) |
| **Loading Skeletons** | Shimmer placeholders while data loads |
| **Empty State** | Friendly message with clear search option when no results found |
| **Toast Notifications** | Success and error feedback on all actions |
| **Keyboard Shortcut** | Press / to instantly focus the search bar |
| **Responsive Design** | Fully optimized for mobile and desktop |
| **Smooth Animations** | Card hover effects and staggered fade-in on load |

---
## Screenshots

### Main Product Catalog
![Product Catalog](./screenshots/catalog.png)

### Live Search with Highlighting
![Search Results](./screenshots/search.png)

### Empty State
![Empty State](./screenshots/empty-state.png)


---
## Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| **Frontend** | React 18 + TypeScript | Component-based UI with strong typing for maintainability |
| **Build Tool** | Vite | Extremely fast HMR and dev server with minimal configuration |
| **Styling** | Tailwind CSS | Utility-first CSS for rapid, consistent UI without custom CSS bloat |
| **Icons** | Lucide React | Lightweight, consistent icon set that pairs well with Tailwind |
| **Backend** | Node.js + Express + TypeScript | Lightweight, battle-tested REST API stack |
| **Database** | SQLite + better-sqlite3 | Zero setup, no external DB server required, synchronous API keeps code simple |
| **Runtime** | tsx | Run TypeScript directly in development without a separate compile step |

---

## Setup and Run Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (bundled with Node.js)

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ProductVault.git
cd ProductVault
```

---

### Step 2 — Start the Backend Server

```bash
cd server
npm install
npm run dev
```

The API will start at **http://localhost:3001**

On first launch, the SQLite database is automatically created and seeded with 24 sample products across 5 categories.

You should see:
Server running on port 3001

Database initialized and seeded successfully

---

### Step 3 — Start the Frontend

Open a new terminal window:

```bash
cd client
npm install
npm run dev
```

The app will open at **http://localhost:5173**

> **Note:** Both terminals must be running at the same time for the app to work.

---

### Verify It Is Working

- Frontend: http://localhost:5173 — should show the product catalog
- Backend: http://localhost:3001/api/products — should return JSON data

---

## Project Structure
ProductVault/

├── client/                       # React + Vite frontend

│   ├── src/

│   │   ├── api/                  # API client functions

│   │   ├── components/           # Reusable UI components

│   │   ├── hooks/                # Custom React hooks

│   │   ├── types/                # TypeScript interfaces

│   │   ├── utils/                # Helper functions

│   │   └── App.tsx               # Root component and state management

│   ├── .env                      # Frontend environment variables

│   └── package.json

│

├── server/                       # Express + SQLite backend

│   ├── src/

│   │   ├── middleware/           # Request validation middleware

│   │   ├── routes/               # API route handlers

│   │   ├── types/                # TypeScript interfaces

│   │   ├── db.ts                 # Database setup and seeding

│   │   └── index.ts              # Server entry point

│   ├── data/

│   │   └── products.db           # SQLite database file (auto-created)

│   ├── .env                      # Server environment variables

│   └── package.json

│

└── README.md

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/products` | Fetch all products |
| `GET` | `/api/products/search?q=query` | Search by name (partial, case-insensitive) |
| `POST` | `/api/products` | Create a new product |
| `PATCH` | `/api/products/:id` | Update product stock count |

### Product Schema

```json
{
  "id": 1,
  "name": "Wireless Bluetooth Headphones",
  "description": "Premium over-ear headphones with active noise cancellation.",
  "category": "Electronics",
  "price": 149.99,
  "stock": 45,
  "createdAt": "2025-06-17 12:00:00"
}
```

### Validation Rules

| Field | Rule |
|---|---|
| `name` | Required, 2 to 100 characters |
| `description` | Required, 10 to 500 characters |
| `category` | Must be one of the 5 allowed categories |
| `price` | Required, must be a positive number |
| `stock` | Required, must be a non-negative integer |

---

## Environment Variables

### Server — server/.env

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | API server port |
| `DATABASE_PATH` | `./data/products.db` | SQLite database file path |
| `CORS_ORIGIN` | `http://localhost:5173` | Allowed frontend origin |

### Client — client/.env

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001` | Backend API base URL |

---

## Assumptions

1. **No authentication** — The app is intentionally open. Authentication was out of scope for this assessment.
2. **Search is name-based** — Partial, case-insensitive matching on the name field. Category filtering is applied client-side.
3. **Stock thresholds** — Out of Stock = 0 units, Low Stock = 1 to 5 units, In Stock = 6 or more units.
4. **Fixed categories** — Electronics, Clothing, Home and Kitchen, Books, Sports.
5. **Local use** — SQLite chosen for zero-setup convenience over a production database.
6. **USD pricing** — All prices stored and displayed in USD with two decimal places.
7. **No image support** — Excluded to keep scope focused on core search and catalog requirements.
8. **Manual stock management** — Stock is managed via the Deduct Stock modal. No automated inventory system.

---


## AI Tools Note

### Tools Used

- **Claude by Anthropic** — Primary planning, architecture, and prompt engineering assistant
- **Cursor AI** — AI-powered IDE used for applying code changes across the full project
- **Trae AI** — Used as a Cursor alternative when free tier limits were reached

### How They Helped

Claude was used as the core development partner throughout the entire project lifecycle. Rather than writing code manually, I used a structured prompt-driven approach — describing features in precise, technical language and having Claude generate production-ready implementations. This covered the full stack: Express API design, SQLite schema, React component architecture, TypeScript interfaces, Tailwind styling, and UX interactions. Features like debounced live search, search term highlighting, the Stock Overview inventory panel, the Deduct Stock modal with live preview, and the responsive mobile layout were all built through iterative prompting — describing the desired behavior in detail, reviewing the output, identifying gaps, and refining with follow-up prompts.

Cursor AI and Trae AI served as the execution environment — AI-powered IDEs that could apply Claude-generated prompts with full awareness of the existing codebase, ensuring changes were consistent across files. The biggest challenge was learning to write precise prompts: vague instructions produced generic boilerplate, while specific prompts that included exact CSS values, component behavior, edge cases, and TypeScript constraints produced high-quality output. This project demonstrated that effective AI-assisted development is not just about using the tools — it is about knowing how to communicate requirements clearly enough that the AI can execute them correctly the first time.

---

## License

MIT — free to use, modify, and distribute.