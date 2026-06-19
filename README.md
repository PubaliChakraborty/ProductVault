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
- [Known Limitations](#known-limitations)
- [AI Tools Note](#ai-tools-note)

---

## Features

| Feature | Description |
|---|---|
| **Live Search** | Instant client-side search as you type — filters the already-loaded product list with no network call per keystroke |
| **Search Highlighting** | Matched text is bolded in product names |
| **Search Suggestions** | Dropdown suggestions appear while typing, filtered by active category and stock filters |
| **Category Filter** | Narrow results by Electronics, Clothing, Home & Kitchen, Books, Sports |
| **Sort Options** | Sort by price (low/high), name (A-Z / Z-A), or default order |
| **In Stock Filter** | Toggle to show only available products |
| **Stock Overview** | Header dropdown showing live inventory counts by stock status |
| **Add / Deduct Stock** | Dedicated modals to increase or reduce stock, with reason selection and a live before/after preview |
| **Add Product** | Form with full client-side and server-side validation |
| **Delete Product** | Modal with explicit confirmation checkbox before a product is permanently removed |
| **Stock Badges** | Color-coded: In Stock (green), Low Stock (amber), Out of Stock (red) |
| **Loading Skeletons** | Shimmer placeholders while data loads |
| **Empty State** | Context-aware message (search, filter, or empty catalog) with a clear way to reset |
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
| `GET` | `/api/products/search?q=query` | Server-side search by name (partial, case-insensitive). Built and functional, but not currently called by the frontend — see [Known Limitations](#known-limitations) |
| `POST` | `/api/products` | Create a new product |
| `PATCH` | `/api/products/:id` | Update product stock count |
| `DELETE` | `/api/products/:id` | Delete a product |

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
| `name` | Required, non-empty, 200 characters or fewer |
| `description` | Required, non-empty, 1000 characters or fewer |
| `category` | Must be one of the 5 allowed categories |
| `price` | Required, must be a non-negative number |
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
2. **Search is name-based** — Partial, case-insensitive matching on the name field, filtered client-side along with category and stock filters.
3. **Stock thresholds** — Out of Stock = 0 units, Low Stock = 1 to 5 units, In Stock = 6 or more units.
4. **Fixed categories** — Electronics, Clothing, Home and Kitchen, Books, Sports.
5. **Local use** — SQLite chosen for zero-setup convenience over a production database.
6. **USD pricing** — All prices stored and displayed in USD with two decimal places.
7. **No image support** — Excluded to keep scope focused on core search and catalog requirements.
8. **Manual stock management** — Stock is managed via the Add Stock and Deduct Stock modals. No automated inventory system.

---

## Known Limitations

This section is intentionally honest about the current state of the codebase, so the documentation doesn't drift from what the code actually does.

1. **Search runs entirely client-side.** The full product list is fetched once on load, and filtering, category matching, stock toggling, and sorting all happen in the browser via `useMemo`. This is fast at the current catalog size but does not scale to a very large catalog.
2. **The server-side search endpoint (`GET /api/products/search`) is built and working, but unused.** It was implemented early on for a server-driven search design that was later replaced by client-side filtering. It's kept in place as the natural place to move search logic to if the product catalog grows significantly.
3. **No debouncing is used or needed.** Because search filters an already-loaded array rather than calling an API per keystroke, there's no network request to throttle. A `useDebounce` hook exists in `client/src/hooks/` from the earlier server-driven design but is not currently imported anywhere.
4. **Stock/deletion "reason" fields are UI-only.** The Add Stock, Deduct Stock, and Delete Product modals collect a reason (e.g. "Sold", "Damaged", "Discontinued"), but this is not yet sent to or persisted by the backend — only the resulting stock value or the delete request itself is sent. There is no audit trail of *why* a change was made yet.
5. **No authentication**, as noted in Assumptions — this is a single-user-style tool as it stands.

---

## AI Tools Note

### Tools Used

- **Claude by Anthropic** — Primary planning, architecture, and prompt engineering assistant
- **Cursor AI** — AI-powered IDE used for applying code changes across the full project
- **Trae AI** — Used as a Cursor alternative when free tier limits were reached

### How They Helped

Claude was used as the core development partner throughout the entire project lifecycle. Rather than writing code manually, I used a structured prompt-driven approach — describing features in precise, technical language and having Claude generate production-ready implementations. This covered the full stack: Express API design, SQLite schema, React component architecture, TypeScript interfaces, Tailwind styling, and UX interactions. Features like the live client-side search, search term highlighting, the Stock Overview inventory panel, the Add/Deduct Stock modals with live preview, and the responsive mobile layout were all built through iterative prompting — describing the desired behavior in detail, reviewing the output, identifying gaps, and refining with follow-up prompts.

Cursor AI and Trae AI served as the execution environment — AI-powered IDEs that could apply Claude-generated prompts with full awareness of the existing codebase, ensuring changes were consistent across files. The biggest challenge was learning to write precise prompts: vague instructions produced generic boilerplate, while specific prompts that included exact CSS values, component behavior, edge cases, and TypeScript constraints produced high-quality output. A direct example of this is visible in the codebase itself: an early `useDebounce` hook, built for a server-driven search design, was left in place once search moved to client-side filtering and the hook was no longer needed — a normal artifact of iterating with AI assistance rather than something hidden after the fact. This project demonstrated that effective AI-assisted development is not just about using the tools — it is about knowing how to communicate requirements clearly enough that the AI can execute them correctly the first time, and about reviewing the output critically enough to know when documentation and code have drifted apart.

---

## License

MIT — free to use, modify, and distribute.