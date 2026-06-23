# AdminPro v2 — Complete Documentation

## Table of Contents

1. [Overview](#1-overview)
2. [Requirements](#2-requirements)
3. [Installation](#3-installation)
4. [Project Structure](#4-project-structure)
5. [Pages Reference](#5-pages-reference)
6. [Component API](#6-component-api)
7. [Context API Reference](#7-context-api-reference)
8. [Custom Hooks](#8-custom-hooks)
9. [Mock Data Reference](#9-mock-data-reference)
10. [Theming & Customization](#10-theming--customization)
11. [Animation System](#11-animation-system)
12. [Routing](#12-routing)
13. [Connecting a Real Backend](#13-connecting-a-real-backend)
14. [Deployment](#14-deployment)
15. [FAQ](#15-faq)

---

## 1. Overview

**AdminPro v2** is a premium React admin dashboard template built for SaaS applications, internal tools, analytics platforms, and digital marketplaces.

| Property | Value |
|---|---|
| Product Name | AdminPro |
| Version | 2.0.0 |
| Type | Admin Dashboard Template |
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 7 |
| Charts | Recharts 3 |
| State Management | Context API |
| Theme | Dark + Light (localStorage persisted) |
| License | MIT |

---

## 2. Requirements

| Tool | Minimum Version |
|---|---|
| Node.js | 18.x or higher |
| npm | 9.x or higher |
| Modern Browser | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |

---

## 3. Installation

### Step 1 — Unzip the package

```
admin-dashboard/
```

### Step 2 — Install dependencies

```bash
cd admin-dashboard
npm install
```

### Step 3 — Start development

```bash
npm run dev
```

Navigate to **http://localhost:5173**

### Step 4 — Build for production

```bash
npm run build
```

Output is in `dist/` — deploy to any static host.

### Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Build optimised production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## 4. Project Structure

```
admin-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── RevenueChart.jsx        Area chart — revenue & profit
│   │   │   ├── TrafficChart.jsx        Donut chart — traffic channels
│   │   │   └── UserGrowthChart.jsx     Bar chart — monthly new users
│   │   ├── layout/
│   │   │   ├── DashboardLayout.jsx     Root layout — sidebar + navbar + <Outlet>
│   │   │   ├── Sidebar.jsx             Collapsible navigation sidebar
│   │   │   └── Navbar.jsx              Top bar — search, notifications, theme
│   │   ├── ui/
│   │   │   ├── StatCard.jsx            Animated KPI card with count-up
│   │   │   ├── DataTable.jsx           Sortable data table
│   │   │   ├── SearchBar.jsx           Controlled search input
│   │   │   ├── Pagination.jsx          Smart page navigator
│   │   │   ├── Modal.jsx               Accessible modal dialog
│   │   │   └── Badge.jsx               Status/label badge
│   │   └── ProtectedRoute.jsx          Auth guard — redirects to /login
│   ├── context/
│   │   ├── AuthContext.jsx             Login · logout · user state
│   │   ├── ThemeContext.jsx            Dark/light toggle
│   │   └── ToastContext.jsx            Toast notification system
│   ├── hooks/
│   │   ├── useCountUp.js               Viewport-triggered number animation
│   │   └── useInView.js                IntersectionObserver visibility hook
│   ├── data/
│   │   └── mockData.js                 All sample data (users, products, orders…)
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── UsersPage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── AnalyticsPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── ProfilePage.jsx
│   ├── App.jsx                         Route tree
│   ├── main.jsx                        React root entry
│   └── index.css                       Tailwind layers + custom utilities
├── tailwind.config.js
├── vite.config.js
├── package.json
├── README.md
├── CHANGELOG.md
└── docs/
    ├── README.md
    ├── DOCUMENTATION.md               ← this file
    ├── INSTALLATION_GUIDE.md
    ├── CUSTOMER_SUPPORT.md
    ├── GUMROAD_LISTING.md
    ├── SEO_KEYWORDS.md
    └── THEMFOREST_LISTING.md
```

---

## 5. Pages Reference

### Login Page — `/login`

**File:** `src/pages/LoginPage.jsx`

Features:
- 3 animated background blobs (float + pulse-soft)
- Pre-filled demo credentials with info card
- Password show/hide toggle
- "Remember me" checkbox
- Forgot password link
- Animated submit button — spinner on loading, arrow on idle
- Technology badge pills with stagger entrance
- Dark/Light toggle button (top-right)

### Dashboard Home — `/dashboard`

**File:** `src/pages/DashboardPage.jsx`

Widgets:
| Widget | Data Source |
|---|---|
| 4 KPI StatCards | `dashboardStats` |
| Revenue area chart | `revenueData` |
| Traffic donut chart | `trafficData` |
| Recent orders table (6 rows) | `orders` |
| Activity timeline (5 items) | `recentActivity` |
| Team performance | `teamMembers` |
| Top countries | `topCountries` |
| Live clock | `Date` (1s interval) |

### User Management — `/users`

**File:** `src/pages/UsersPage.jsx`

| Feature | Detail |
|---|---|
| Add user | Modal form — name, email, role, status |
| Edit user | Pre-filled modal form |
| Delete user | Confirm dialog |
| Search | Live filter on name + email |
| Sort | name, role, status, joined date |
| Pagination | 5 per page |
| Columns | Name/avatar, Role badge, Status badge, Joined, Last Login |

### Product Management — `/products`

**File:** `src/pages/ProductsPage.jsx`

| Feature | Detail |
|---|---|
| Add product | Modal — name, category, price, stock, status |
| Edit product | Pre-filled modal |
| Delete product | Confirm dialog |
| Search | Live filter on name + category |
| Sort | name, price, stock, sales |
| Columns | Name/category, Price, Stock, Sales, Rating, Status badge |

### Analytics — `/analytics`

**File:** `src/pages/AnalyticsPage.jsx`

| Widget | Detail |
|---|---|
| 4 KPI cards | Avg session, Bounce rate, Conversion, Pages/session |
| Revenue chart | Full year area chart |
| User growth chart | Monthly bar chart |
| Traffic donut | Channel breakdown |
| Time range buttons | 1M · 3M · 6M · 1Y |
| Channel list | Name, visitors, colour indicator |

### Settings — `/settings`

**File:** `src/pages/SettingsPage.jsx`

Tabs: General · Notifications · Security · Appearance · Data & Privacy

| Section | Controls |
|---|---|
| General | Site name, URL, Timezone, Language |
| Notifications | Email, Push, Weekly report, Marketing — all toggles |
| Security | 2FA toggle, Session timeout, Password expiry, Revoke sessions |
| Appearance / Data | Placeholder sections |

### Profile — `/profile`

**File:** `src/pages/ProfilePage.jsx`

| Section | Detail |
|---|---|
| Hero card | Avatar, stats (products/users/tasks/revenue) |
| Personal info | Name, email, phone, location, bio |
| Social links | Website, Twitter/X, LinkedIn |
| Change password | Current, new, confirm fields |

---

## 6. Component API

### `<StatCard />`

```jsx
import StatCard from './components/ui/StatCard'

<StatCard
  title="Total Revenue"        // string — card label
  value="$284,500"             // string — display value (fallback)
  numericValue={284500}        // number — used for count-up animation
  prefix="$"                   // string — '$' renders compact (e.g. $284.5k)
  change="+12.5%"              // string — percentage label
  trend="up"                   // 'up' | 'down' — controls colour + icon
  icon="DollarSign"            // string — any valid Lucide icon name
  color="indigo"               // 'indigo' | 'violet' | 'cyan' | 'emerald'
  delay={0}                    // number ms — stagger entrance delay
/>
```

### `<DataTable />`

```jsx
import DataTable from './components/ui/DataTable'

<DataTable
  columns={[
    { key: 'name',   label: 'Name',   sortable: true },
    { key: 'email',  label: 'Email',  sortable: false },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value, row) => <Badge variant="success">{value}</Badge>
    },
  ]}
  data={rowsArray}             // array of objects
  actions={(row) => (          // optional — renders in last column
    <>
      <button onClick={() => edit(row)}>Edit</button>
      <button onClick={() => del(row)}>Delete</button>
    </>
  )}
/>
```

### `<Modal />`

```jsx
import Modal from './components/ui/Modal'

<Modal
  isOpen={boolean}             // controls visibility
  onClose={() => setOpen(false)}
  title="Dialog Title"
  size="md"                    // 'sm' | 'md' | 'lg' | 'xl'
>
  {/* children */}
</Modal>
```

### `<Badge />`

```jsx
import Badge from './components/ui/Badge'

// variant options:
// 'success' | 'danger' | 'warning' | 'info' | 'default' | 'primary'
<Badge variant="success">Active</Badge>
<Badge variant="danger">Suspended</Badge>
<Badge variant="warning">Processing</Badge>
<Badge variant="info">Editor</Badge>
<Badge variant="primary">Admin</Badge>
<Badge variant="default">Viewer</Badge>
```

### `<Pagination />`

```jsx
import Pagination from './components/ui/Pagination'

<Pagination
  page={currentPage}           // number — 1-based current page
  totalPages={10}              // number
  onChange={(p) => setPage(p)} // callback
/>
```

### `<SearchBar />`

```jsx
import SearchBar from './components/ui/SearchBar'

<SearchBar
  value={query}
  onChange={(val) => setQuery(val)}
  placeholder="Search users..."
/>
```

---

## 7. Context API Reference

### AuthContext

```jsx
import { useAuth } from './context/AuthContext'

const { user, login, logout } = useAuth()

// user object shape:
// { id: 1, name: 'Admin User', email: 'admin@demo.com', role: 'Admin', avatar: 'AU' }

// login(email, password) → returns true on success, false on failure
const ok = login('admin@demo.com', 'admin123')

// logout() → clears user from state + localStorage
logout()
```

### ThemeContext

```jsx
import { useTheme } from './context/ThemeContext'

const { theme, toggleTheme } = useTheme()
// theme: 'light' | 'dark'
// Persisted to localStorage key: 'theme'
// Applies/removes 'dark' class on <html>
```

### ToastContext

```jsx
import { useToast } from './context/ToastContext'

const { addToast } = useToast()

addToast('Saved successfully',  'success')   // green
addToast('Something failed',    'error')     // red
addToast('Please review this',  'warning')   // amber
addToast('FYI message',         'info')      // indigo

// Signature: addToast(message, type, duration)
// duration defaults to 3500ms
// Click any toast to dismiss it immediately
```

---

## 8. Custom Hooks

### `useCountUp(end, duration)`

Animates a number from `0` to `end` using easeOutQuart easing.
Only starts when the attached element enters the viewport (IntersectionObserver).

```js
import useCountUp from './hooks/useCountUp'

const { ref, value } = useCountUp(9821, 1400)

// Attach ref to the DOM element that triggers the animation
return <span ref={ref}>{value.toLocaleString()}</span>
```

| Param | Type | Default | Description |
|---|---|---|---|
| `end` | number | required | Target number |
| `duration` | number | 1400 | Animation duration in ms |

### `useInView(options)`

Returns `{ ref, inView }`. `inView` becomes `true` once the element enters the viewport. Fires only once.

```js
import useInView from './hooks/useInView'

const { ref, inView } = useInView({ threshold: 0.15 })

return (
  <div ref={ref} className={inView ? 'animate-slide-up' : 'opacity-0'}>
    Content
  </div>
)
```

---

## 9. Mock Data Reference

All data is in `src/data/mockData.js`.

| Export | Count | Shape |
|---|---|---|
| `users` | 20 | `{ id, name, email, role, status, avatar, joined, lastLogin, country, plan }` |
| `products` | 15 | `{ id, name, category, price, stock, status, sales, rating, revenue }` |
| `orders` | 12 | `{ id, customer, product, amount, status, date }` |
| `notifications` | 6 | `{ id, title, desc, time, read, type }` |
| `teamMembers` | 4 | `{ id, name, role, avatar, tasks, completed, color }` |
| `revenueData` | 12 | `{ month, revenue, expenses, profit }` |
| `trafficData` | 5 | `{ name, value, color }` |
| `userGrowthData` | 12 | `{ month, users }` |
| `categorySalesData` | 4 | `{ category, sales, revenue, color }` |
| `recentActivity` | 8 | `{ id, user, action, time, type }` |
| `dashboardStats` | 4 | `{ title, value, numericValue, prefix, change, trend, icon, color }` |
| `topCountries` | 5 | `{ country, users, revenue, percent }` |

---

## 10. Theming & Customization

### Change brand colour

Edit `tailwind.config.js`:

```js
colors: {
  primary: {
    50:  '#faf5ff',
    100: '#f3e8ff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7',   // ← main brand
    600: '#9333ea',   // ← hover state
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  }
}
```

### Change font

In `src/index.css` replace the Google Fonts import:
```css
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
```

In `tailwind.config.js`:
```js
fontFamily: { sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'] }
```

### Add a nav item

In `src/components/layout/Sidebar.jsx`:
```js
import { FileText } from 'lucide-react'

const navItems = [
  ...existingItems,
  { path: '/reports', icon: FileText, label: 'Reports' },
]
```

### Add a new page

1. Create `src/pages/ReportsPage.jsx`
2. In `App.jsx` add:
   ```jsx
   <Route path="reports" element={<ReportsPage />} />
   ```
3. Add the nav item in Sidebar.jsx (above)

### Change items per page (tables)

In `UsersPage.jsx` or `ProductsPage.jsx`:
```js
const PER_PAGE = 10  // change from 5
```

---

## 11. Animation System

AdminPro uses Tailwind CSS custom keyframes defined in `tailwind.config.js`.

| Utility Class | Keyframe | Use Case |
|---|---|---|
| `animate-fade-in` | opacity 0→1 | General reveal |
| `animate-slide-up` | translateY(24px)→0 + fade | Cards, rows, widgets |
| `animate-slide-in` | translateX(-24px)→0 + fade | Sidebar nav items |
| `animate-slide-down` | translateY(-24px)→0 + fade | Dropdowns |
| `animate-scale-in` | scale(0.92)→1 + fade | Modals, dropdowns |
| `animate-bounce-in` | scale(0.6)→1 cubic-bezier elastic | Notification badge |
| `animate-shimmer` | bg-position sweep | Skeleton loaders |
| `animate-pulse-soft` | opacity 1→0.5→1 | Bell icon, live indicators |
| `animate-float` | translateY 0→-6px→0 | Logo icon, login blobs |
| `animate-stagger-1..4` | slideUp with 50/100/150/200ms delay | Section groups |

**Stagger pattern used throughout:**
```jsx
{items.map((item, index) => (
  <div
    key={item.id}
    style={{ animationDelay: `${index * 80}ms` }}
    className="animate-slide-up"
  >
    {/* content */}
  </div>
))}
```

---

## 12. Routing

```
/           →  redirect to /dashboard
/login      →  LoginPage           (public)
/dashboard  →  DashboardPage       (protected)
/users      →  UsersPage           (protected)
/products   →  ProductsPage        (protected)
/analytics  →  AnalyticsPage       (protected)
/settings   →  SettingsPage        (protected)
/profile    →  ProfilePage         (protected)
*           →  redirect to /dashboard
```

Protected routes use `<ProtectedRoute>` which checks `useAuth().user`.
If `user` is `null`, it redirects to `/login` using React Router's `<Navigate>`.

---

## 13. Connecting a Real Backend

### Replace mock auth

In `src/context/AuthContext.jsx`, replace the `login` function body:

```js
const login = async (email, password) => {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!res.ok) return false
    const data = await res.json()
    setUser(data.user)
    localStorage.setItem('admin_user', JSON.stringify(data.user))
    // store JWT:  localStorage.setItem('token', data.token)
    return true
  } catch {
    return false
  }
}
```

### Replace mock table data

In any page component, add a `useEffect`:

```js
import { useState, useEffect } from 'react'

const [data, setData] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetch('/api/users', {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
    .then(r => r.json())
    .then(json => { setData(json.users); setLoading(false) })
}, [])
```

---

## 14. Deployment

### Vercel (recommended)

```bash
npm run build
npx vercel --prod
```

### Netlify

```bash
npm run build
# drag & drop the dist/ folder to Netlify dashboard
# or: npx netlify deploy --prod --dir=dist
```

### AWS S3 + CloudFront

```bash
npm run build
aws s3 sync dist/ s3://your-bucket --delete
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Docker

```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t adminpro .
docker run -p 80:80 adminpro
```

---

## 15. FAQ

**Q: Node version errors on install?**  
A: Use Node 18+. Run `node -v` to check. Use `nvm use 18` if you have nvm.

**Q: How do I use TypeScript?**  
A: Rename `.jsx` → `.tsx`, install `@types/react @types/react-dom`, add `tsconfig.json`. All components are written cleanly and are easy to annotate.

**Q: Can I remove the mock data?**  
A: Yes. Delete `src/data/mockData.js` and replace all imports with your API calls in `useEffect` hooks inside each page.

**Q: The charts don't show in dark mode properly?**  
A: Recharts doesn't natively read CSS variables. The `stroke` / `fill` colours in chart components are hardcoded. Adjust them in `src/components/charts/`.

**Q: How do I add role-based access control (RBAC)?**  
A: Extend `ProtectedRoute.jsx` to accept a `requiredRole` prop and compare it against `useAuth().user.role`.

**Q: How do I add i18n (translations)?**  
A: Install `react-i18next`, wrap the app in `<I18nextProvider>`, and replace string literals with `t('key')`.

**Q: Production build warning about chunk size?**  
A: This is a Vite/Rolldown warning for the Recharts bundle. It doesn't affect functionality. Add code-splitting with `React.lazy()` per page to reduce initial load.

---

*AdminPro v2.0 — Documentation last updated December 2024*
