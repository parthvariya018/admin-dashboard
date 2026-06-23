# AdminPro v2 — Premium React Admin Dashboard

<div align="center">

![AdminPro Banner](../screenshots/dashboard.png)

**Production-ready · Fully animated · Dark/Light Mode · 7 Pages · 15+ Components**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

</div>

---

## 🚀 Quick Start

```bash
# Clone or unzip the package
cd admin-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173**

**Demo credentials:** `admin@demo.com` / `admin123`

---

## ✨ Why AdminPro?

| | AdminPro v2 |
|---|---|
| Animated KPI counters | ✅ |
| Dark / Light mode | ✅ |
| Full CRUD with modals | ✅ |
| Notification dropdown | ✅ |
| Recharts (3 chart types) | ✅ |
| Sortable tables | ✅ |
| Protected routes | ✅ |
| Mobile responsive | ✅ |
| 20 users / 15 products mock data | ✅ |
| Production build ready | ✅ |

---

## 📄 Pages

| # | Route | Description |
|---|---|---|
| 1 | `/login` | Animated login with floating blobs |
| 2 | `/dashboard` | KPIs, charts, orders, activity, team |
| 3 | `/users` | Full CRUD — search, sort, paginate |
| 4 | `/products` | Full CRUD — ratings, revenue, status |
| 5 | `/analytics` | 3 chart types + KPI cards |
| 6 | `/settings` | Tabbed settings with toggles |
| 7 | `/profile` | Editable profile + social links |

---

## 🧩 Components

- `StatCard` — animated count-up KPI card
- `DataTable` — sortable, with custom cell renderers
- `Modal` — 4 sizes, backdrop blur, scroll lock
- `Badge` — 6 variants (success, danger, warning, info, default, primary)
- `Pagination` — smart page range with ellipsis
- `SearchBar` — with clear button
- `RevenueChart` — dual area (revenue + profit)
- `TrafficChart` — donut with legend
- `UserGrowthChart` — monthly bar chart
- `Sidebar` — collapsible, active indicator, online dot
- `Navbar` — notification dropdown, theme toggle, search

---

## 📦 Tech Stack

| Library | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| Tailwind CSS | 3 |
| React Router | 7 |
| Recharts | 3 |
| Lucide React | latest |
| clsx | 2 |

---

## 📁 Folder Structure

```
admin-dashboard/
├── src/
│   ├── components/
│   │   ├── charts/        RevenueChart, TrafficChart, UserGrowthChart
│   │   ├── layout/        DashboardLayout, Sidebar, Navbar
│   │   ├── ui/            StatCard, DataTable, Modal, Badge, Pagination, SearchBar
│   │   └── ProtectedRoute.jsx
│   ├── context/           AuthContext, ThemeContext, ToastContext
│   ├── hooks/             useCountUp, useInView
│   ├── data/              mockData.js
│   ├── pages/             7 page components
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
├── DOCUMENTATION.md
├── CHANGELOG.md
└── package.json
```

---

## 🎨 Animations

| Class | Effect |
|---|---|
| `animate-fade-in` | Fade from transparent |
| `animate-slide-up` | Slide up + fade |
| `animate-slide-in` | Slide from left |
| `animate-scale-in` | Scale from 92% |
| `animate-bounce-in` | Elastic bounce |
| `animate-shimmer` | Skeleton shimmer |
| `animate-float` | Gentle bob |
| `animate-pulse-soft` | Soft opacity pulse |
| `animate-stagger-1..4` | Cascading delays |

---

## 🔐 Demo Credentials

```
Email:    admin@demo.com
Password: admin123
```

---

## 📜 License

**MIT** — free for personal and commercial use. No attribution required.

---

## 📬 Support

See `docs/CUSTOMER_SUPPORT.md` or email the seller from your marketplace purchase receipt.
