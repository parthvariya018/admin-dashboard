# Changelog — AdminPro

All notable changes are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [2.0.0] — 2024-12-20

### Added — Animations & Hooks

- `useCountUp` hook — animates numbers from 0 to target using easeOutQuart, triggered only when element enters viewport via IntersectionObserver
- `useInView` hook — reusable viewport visibility detection (fires once, auto-disconnects observer)
- StatCard count-up animation — each card's number rolls up independently
- Staggered StatCard entrance — 80ms delay multiplied by card index
- Staggered sidebar nav items — `animate-slide-in` with 50ms per-item delay
- Active nav item left-bar indicator — 3px primary-500 pill on left edge
- Sidebar logo floating animation — gentle 3s bob using `animate-float`
- Sidebar collapse button rotates 180° on hover
- Online status dot on sidebar user avatar (emerald, ring-bordered)
- Navbar bell icon soft-pulses when unread notifications exist (`animate-pulse-soft`)
- Notification badge bounces in with elastic spring (`animate-bounce-in`)
- Notification dropdown scales in from 92% (`animate-scale-in`)
- Login page — 3 layered floating blobs (blur-3xl, float + pulse-soft)
- Login submit arrow icon slides right on hover (`group-hover:translate-x-1`)
- Login feature badge pills stagger in on load
- Dashboard order table rows fade in with per-row delay
- Activity timeline vertical connector line with ring-bordered avatars
- Team performance rows and country rows cascade in with slide-up stagger
- Progress bars animate width from 0% → value on scroll-in
- Live clock (1s interval) in Dashboard chart card header

### Added — New Tailwind Keyframes / Utilities

- `slideDown` — translateY(-24px)→0 + fade (for dropdowns)
- `scaleIn` — scale(0.92)→1 + fade (for modals, dropdowns)
- `bounceIn` — scale(0.6)→1 cubic-bezier(0.34,1.56,0.64,1)
- `pulseSoft` — opacity 1→0.5→1 loop
- `float` — translateY 0→-6px→0 loop
- `progress` — width 0→var(--progress-width)
- `animate-stagger-1` through `animate-stagger-4` utility classes
- `.skeleton` CSS utility — shimmer gradient for loading states
- `.glow-primary` / `.glow-emerald` — box-shadow glow helpers
- `.card-hover` — card + lift + shadow on hover
- `.progress-bar` — reusable progress bar element

### Added — Mock Data

| Data Set | Before | After |
|---|---|---|
| Users | 8 | 20 (+ country, plan fields) |
| Products | 8 | 15 (+ revenue field) |
| Orders | 0 | 12 |
| Notifications | 0 | 6 |
| Team Members | 0 | 4 |
| Recent Activity | 5 | 8 |
| Traffic Channels | 4 | 5 (+ Email) |
| Dashboard Stats | 4 | 4 (+ numericValue, prefix for count-up) |
| Category Sales | 0 | 4 |
| Top Countries | 0 | 5 |

### Added — UI Widgets

- Notification dropdown panel in Navbar — per-type icons (order/user/warning/review/product), mark-all-read, individual read/unread toggle
- Recent Orders table on Dashboard — last 6 orders with status badges
- Activity timeline on Dashboard — vertical connector line, ring avatars
- Team performance widget — gradient avatars, animated task progress bars
- Top countries widget — animated revenue percentage bars

### Changed

- `StatCard` rebuilt — count-up number, pill-style trend badge (replaces inline text), bottom progress bar indicator, entrance animation
- `Sidebar` rebuilt — active left-bar, floating logo, hover-rotate on collapse button, online dot, gradient avatar
- `Navbar` rebuilt — notification dropdown, hover-rotate on theme icon, gradient avatar with hover scale
- `LoginPage` rebuilt — floating blob background, staggered badges, arrow CTA, improved layout
- `DashboardPage` rebuilt — full widget grid with stagger, timeline, orders, team, countries, live clock
- `index.css` — added `.skeleton`, `.glow-*`, `.card-hover`, `.progress-bar`, `nav-active-indicator`
- `tailwind.config.js` — 6 new keyframes, 10 new animation utilities

### Added — Documentation

- `docs/README.md` — polished product README with badges
- `docs/DOCUMENTATION.md` — complete component API, hooks, context, routing, backend integration, deployment
- `docs/INSTALLATION_GUIDE.md` — step-by-step setup, common errors + fixes
- `docs/CUSTOMER_SUPPORT.md` — support scope, bug template, FAQ
- `docs/GUMROAD_LISTING.md` — product description, pricing, tags, cover image guide
- `docs/SEO_KEYWORDS.md` — primary, secondary, long-tail keywords + social copy
- `docs/THEMEFOREST_LISTING.md` — full ThemeForest item description and metadata
- `screenshots/README.md` — screenshot capture instructions per page
- `demo/README.md` — demo video recording instructions + timestamped script

---

## [1.0.0] — 2024-12-18

### Initial Release

- Vite 8 + React 19 project scaffold
- Tailwind CSS 3 with `darkMode: 'class'`
- React Router 7 with `<ProtectedRoute>`
- Context API — AuthContext, ThemeContext, ToastContext
- 7 pages: Login, Dashboard, Users, Products, Analytics, Settings, Profile
- Components: StatCard, DataTable, SearchBar, Pagination, Modal, Badge
- Charts: RevenueChart (area), TrafficChart (donut), UserGrowthChart (bar)
- Full CRUD on Users (8 records) and Products (8 records)
- Collapsible sidebar with active NavLink styling
- Dark/Light theme toggle persisted to localStorage
- Toast notifications — success, error, warning, info
- 3 animation utilities: `fade-in`, `slide-in`, `slide-up`
- `npm run build` verified ✅

---

*AdminPro — Changelog · github.com/yourhandle/adminpro*
