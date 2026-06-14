# 📊 React Enterprise Dashboard — Demo

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-RTK_Query-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn％2Fui-components-000000)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

> **Demo / reference implementation** inspired by enterprise agent-portal & incentive-dashboard
> work. **This is not company code** — it runs entirely in the browser with a
> [Mock Service Worker](https://mswjs.io/) backend, so there's nothing to deploy.

An admin/agent console showcasing the front-end patterns behind a real enterprise dashboard:
a reusable **data table**, **charts**, a **schema-driven form builder**, **role-based route
guards**, a **notification center**, **axios interceptors**, and **RTK Query** for data fetching.

---

## ✨ Features

- **Reusable data table** — generic sorting, global filtering and pagination (`shared/DataTable.tsx`).
- **Dashboard charts** — KPI cards + area / bar / pie charts (Recharts) from RTK Query data.
- **Form builder** — a form rendered & validated from a declarative config (react-hook-form + zod).
- **Role-based route guards** — `RequireAuth` / `RequireRole`; role derived from the login email.
- **Notification center** — Redux-backed dropdown with unread badge and mark-as-read.
- **Axios interceptors** — bearer-token injection + error normalisation, reused by RTK Query via a custom `axiosBaseQuery`.
- **Error boundary**, **light/dark theme toggle**, responsive layout.
- **shadcn/ui-style primitives** built with Tailwind + CVA (button, card, input, badge, table).

## 🏛️ Architecture

Feature-based folders. Data flows through a single axios instance (interceptors) that RTK Query
wraps, and MSW intercepts the requests in the browser.

```mermaid
flowchart LR
    subgraph UI["Feature pages"]
        D[Dashboard] --- A[Agents] --- F[Form Builder]
    end
    subgraph State["Redux Toolkit store"]
        AUTH[auth slice]
        NOTIF[notifications slice]
        RTKQ[(RTK Query cache)]
    end
    UI --> State
    RTKQ --> BQ[axiosBaseQuery]
    BQ --> AX[axios + interceptors]
    AX -->|/api/*| MSW[(Mock Service Worker)]
    MSW --> SEED[(seed data)]
```

## 🧱 Project structure

```
react-enterprise-dashboard-demo/
├── src/
│   ├── app/                  # store, typed hooks
│   ├── components/
│   │   ├── ui/               # shadcn/ui-style primitives (button, card, table, badge…)
│   │   └── layout/           # sidebar, topbar, notification center, theme toggle
│   ├── features/
│   │   ├── api/              # RTK Query service (dashboardApi)
│   │   ├── auth/             # authSlice, login page, route guards
│   │   ├── dashboard/        # charts + KPI cards
│   │   ├── agents/           # data table page
│   │   ├── forms/            # schema-driven form builder
│   │   └── notifications/    # notifications slice
│   ├── lib/                  # cn util, axios instance + interceptors, axiosBaseQuery
│   ├── shared/               # DataTable, ErrorBoundary
│   ├── mocks/                # MSW handlers + seed data
│   └── types.ts
├── Dockerfile · nginx.conf · docker-compose.yml
└── tailwind.config.js · vite.config.ts
```

## 🚀 Run it locally

**Option A — Node (dev server with HMR):**

```bash
npm install        # postinstall emits the MSW worker into /public
npm run dev        # http://localhost:5174
```

**Option B — Docker (static build behind nginx):**

```bash
docker compose up --build   # http://localhost:8082
```

### Sign in

Any email + any password (≥ 4 chars). Your **role comes from the email prefix**, so you can
explore role-based access:

| Email                 | Role    |
|-----------------------|---------|
| `admin@demo.local`    | Admin   |
| `manager@demo.local`  | Manager |
| `agent@demo.local`    | Agent   |

Then explore: **Dashboard** (charts), **Agents** (sort/filter/paginate), **Form Builder**
(validated submit pushes a live notification).

## 🧪 Type checking

```bash
npm run build    # runs `tsc -b` (strict) then a production Vite build
```

## 📝 Notes

- **No backend.** MSW answers every `/api/*` call from seeded data; the axios interceptors are
  written exactly as they'd be for a real API.
- The Tailwind theme uses shadcn/ui design tokens (CSS variables) with a dark mode.

## 📄 License

[MIT](./LICENSE) © 2026 Sira Sirapavarad
