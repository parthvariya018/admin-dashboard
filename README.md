# AdminPro v2 — Premium React Admin Dashboard

> Production-ready · Commercially sellable · Dark/Light · Fully animated

---

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open → **http://localhost:5173**  
Login → `admin@demo.com` / `admin123`

---

## 📸 Screenshots

> Capture with Chrome DevTools → `Ctrl+Shift+P` → "Capture full size screenshot"

| Page | Preview |
|---|---|
| Login (Light) | `screenshots/login-light.png` |
| Login (Dark) | `screenshots/login-dark.png` |
| Dashboard | `screenshots/dashboard.png` |
| Users | `screenshots/users.png` |
| Products | `screenshots/products.png` |
| Analytics | `screenshots/analytics.png` |
| Settings | `screenshots/settings.png` |
| Profile | `screenshots/profile.png` |
| Mobile | `screenshots/mobile-375.png` |

**Quick capture script (Chrome):**
1. `npm run dev`
2. Open Chrome → navigate to each page
3. `F12` → `Ctrl+Shift+P` → type "full size screenshot" → Enter
4. Save to `/screenshots/`

---

## 🎬 Demo Video

**File:** `demo/demo.mp4`  
**Duration:** ~2–3 minutes  
**Resolution:** 1920×1080 @ 60fps

**Script outline:**
1. Start on Login page — show animated blobs, type credentials, hit Sign In
2. Dashboard loads — watch stat cards count up, charts animate in
3. Toggle dark mode — smooth transition
4. Open notification bell — show dropdown with read/unread
5. Navigate to Users — search, sort, add a user via modal, delete
6. Navigate to Analytics — time range selector, charts
7. Collapse sidebar — show mobile-friendly layout
8. Profile → edit form → save → toast notification

**Recording tools:**
- Windows: `Win + G` (Xbox Game Bar) or [OBS Studio](https://obsproject.com)
- Mac: QuickTime Player → New Screen Recording
- Online: [Loom](https://loom.com) · [Screenity](https://chrome.google.com/webstore/detail/screenity)

---

## 📦 Tech Stack

| | |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Lightning-fast build tool |
| **Tailwind CSS 3** | Utility-first styling |
| **React Router 6** | Client-side routing |
| **Recharts 2** | Charts (Area, Bar, Donut) |
| **Lucide React** | Icon library |
| **Context API** | State management |

---

## ✨ What's New in v2

- **Animated stat cards** — numbers count up from 0 on scroll into view
- **20 users, 15 products, 12 orders** of realistic mock data
- **Notification dropdown** with read/unread state, per-type icons
- **Activity timeline** with vertical connector line
- **Team performance** widget with animated progress bars
- **Top countries** revenue breakdown
- **10 new animation keyframes** (bounce-in, scale-in, float, shimmer…)
- **Staggered entrances** on every page section
- **Live clock** in dashboard chart header
- **Online dot** on sidebar user avatar
- **Floating background blobs** on login page
- Full `DOCUMENTATION.md` + `CHANGELOG.md`

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── charts/        RevenueChart, TrafficChart, UserGrowthChart
│   ├── layout/        DashboardLayout, Sidebar, Navbar
│   ├── ui/            StatCard, DataTable, Modal, Badge, Pagination, SearchBar
│   └── ProtectedRoute.jsx
├── context/           AuthContext, ThemeContext, ToastContext
├── hooks/             useCountUp, useInView
├── data/              mockData.js  (20 users · 15 products · 12 orders · …)
├── pages/             Login, Dashboard, Users, Products, Analytics, Settings, Profile
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🎨 Customization

```js
// tailwind.config.js — change brand color
colors: { primary: { 500: '#your-color', 600: '#your-dark' } }
```

```jsx
// Sidebar.jsx — add nav items
const navItems = [
  { path: '/reports', icon: FileText, label: 'Reports' },
]
```

---

## 📜 License

**MIT** — free for personal and commercial use. No attribution required.

---

*AdminPro v2.0 · See DOCUMENTATION.md for full API reference*
