  # AdminPro — Complete Documentation

  ## Table of Contents
  1. [Overview](#overview)
  2. [Quick Start](#quick-start)
  3. [Folder Structure](#folder-structure)
  4. [Pages](#pages)
  5. [Components](#components)
  6. [Context / State Management](#context--state-management)
  7. [Hooks](#hooks)
  8. [Mock Data](#mock-data)
  9. [Theming & Customization](#theming--customization)
  10. [Animations](#animations)
  11. [Routing](#routing)
  12. [Demo Credentials](#demo-credentials)
  13. [Screenshots](#screenshots)
  14. [Demo Video](#demo-video)
  15. [FAQ](#faq)
  16. [License](#license)

  ---

  ## Overview

  **AdminPro** is a premium, production-ready React admin dashboard template.  
  It is built for SaaS products, internal tools, and marketplace sale.

  | Feature | Detail |
  |---|---|
  | Framework | React 18 + Vite 5 |
  | Styling | Tailwind CSS v3 |
  | Routing | React Router v6 |
  | State | Context API |
  | Charts | Recharts 2 |
  | Icons | Lucide React |
  | Theme | Dark / Light (persisted) |
  | Auth | JWT-ready mock auth |

  ---

  ## Quick Start

  ```bash
  # 1. Install dependencies
  npm install

  # 2. Start development server
  npm run dev

  # 3. Open browser
  # http://localhost:5173

  # 4. Build for production
  npm run build
  ```

  **Demo credentials:** `admin@demo.com` / `admin123`

  ---

  ## Folder Structure

  ```
  admin-dashboard/
  ├── public/
  │   └── favicon.svg
  ├── src/
  │   ├── components/
  │   │   ├── charts/
  │   │   │   ├── RevenueChart.jsx       ← Area chart (revenue + profit)
  │   │   │   ├── TrafficChart.jsx       ← Donut chart (traffic sources)
  │   │   │   └── UserGrowthChart.jsx    ← Bar chart (user growth)
  │   │   ├── layout/
  │   │   │   ├── DashboardLayout.jsx    ← Main wrapper (sidebar + navbar + outlet)
  │   │   │   ├── Sidebar.jsx            ← Collapsible nav sidebar
  │   │   │   └── Navbar.jsx             ← Top bar with search, notifications, theme
  │   │   ├── ui/
  │   │   │   ├── StatCard.jsx           ← Animated KPI card
  │   │   │   ├── DataTable.jsx          ← Sortable table
  │   │   │   ├── SearchBar.jsx          ← Debounced search input
  │   │   │   ├── Pagination.jsx         ← Smart paginator
  │   │   │   ├── Modal.jsx              ← Accessible modal dialog
  │   │   │   └── Badge.jsx              ← Status/type badge
  │   │   └── ProtectedRoute.jsx         ← Auth guard HOC
  │   ├── context/
  │   │   ├── AuthContext.jsx            ← Login / logout / user state
  │   │   ├── ThemeContext.jsx           ← dark/light toggle + localStorage
  │   │   └── ToastContext.jsx           ← Toast notification system
  │   ├── hooks/
  │   │   ├── useCountUp.js              ← Animated number counter (IntersectionObserver)
  │   │   └── useInView.js               ← Detect element entering viewport
  │   ├── data/
  │   │   └── mockData.js                ← 20 users, 15 products, orders, notifications …
  │   ├── pages/
  │   │   ├── LoginPage.jsx
  │   │   ├── DashboardPage.jsx
  │   │   ├── UsersPage.jsx
  │   │   ├── ProductsPage.jsx
  │   │   ├── AnalyticsPage.jsx
  │   │   ├── SettingsPage.jsx
  │   │   └── ProfilePage.jsx
  │   ├── App.jsx                        ← Route definitions
  │   ├── main.jsx                       ← Entry point
  │   └── index.css                      ← Tailwind + custom CSS
  ├── tailwind.config.js
  ├── vite.config.js
  ├── README.md
  ├── DOCUMENTATION.md
  └── CHANGELOG.md
  ```

  ---

  ## Pages

  ### 1. Login Page (`/login`)
  - Animated floating background blobs
  - Pre-filled demo credentials
  - Password visibility toggle
  - Dark/Light mode toggle
  - Animated submit button with arrow icon
  - Feature badge pills

  ### 2. Dashboard Home (`/dashboard`)
  - 4 animated KPI stat cards with count-up numbers
  - Revenue area chart (revenue + profit overlay)
  - Traffic sources donut chart
  - Recent orders table (last 6 orders)
  - Activity timeline feed
  - Team performance with progress bars
  - Top countries revenue breakdown
  - Live clock in chart header

  ### 3. User Management (`/users`)
  - Full CRUD (Add / Edit / Delete)
  - Sortable columns (name, role, status, joined date)
  - Live search filter
  - Pagination (5 per page)
  - Role badges (Admin / Editor / Viewer)
  - Status badges (Active / Inactive / Suspended)
  - Avatar initials
  - Modal forms for add/edit
  - Confirm dialog for delete

  ### 4. Product Management (`/products`)
  - Full CRUD
  - Category filter + search
  - Star rating display
  - Revenue per product
  - Status (Published / Draft / Archived)
  - Sortable columns

  ### 5. Analytics (`/analytics`)
  - 4 KPI cards (session duration, bounce rate, conversion, pages/session)
  - Full-year revenue & profit area chart
  - User growth bar chart
  - Traffic channel donut chart
  - Time range selector (1M / 3M / 6M / 1Y)
  - Channel revenue breakdown list

  ### 6. Settings (`/settings`)
  - Tabbed sidebar layout (General, Notifications, Security, Appearance, Data)
  - Toggle switches with smooth animation
  - Session timeout / password expiry inputs
  - Two-factor authentication toggle
  - Revoke all sessions button

  ### 7. Profile (`/profile`)
  - Avatar with upload button
  - Personal stats (products, users managed, tasks, revenue)
  - Editable form (name, email, phone, location, bio)
  - Social links (website, Twitter/X, LinkedIn)
  - Change password section

  ---

  ## Components

  ### StatCard
  ```jsx
  <StatCard
    title="Total Revenue"
    value="$284,500"
    numericValue={284500}
    prefix="$"
    change="+12.5%"
    trend="up"            // 'up' | 'down'
    icon="DollarSign"     // any Lucide icon name
    color="indigo"        // 'indigo' | 'violet' | 'cyan' | 'emerald'
    delay={0}             // stagger delay in ms
  />
  ```

  ### DataTable
  ```jsx
  <DataTable
    columns={[
      { key: 'name',   label: 'Name',   sortable: true },
      { key: 'status', label: 'Status', render: (v) => <Badge>{v}</Badge> },
    ]}
    data={rows}
    actions={(row) => (
      <button onClick={() => edit(row)}>Edit</button>
    )}
  />
  ```

  ### Modal
  ```jsx
  <Modal isOpen={open} onClose={() => setOpen(false)} title="Edit User" size="md">
    <p>Modal content here</p>
  </Modal>
  ```
  Sizes: `sm` | `md` | `lg` | `xl`

  ### Badge
  ```jsx
  <Badge variant="success">Active</Badge>
  <Badge variant="danger">Suspended</Badge>
  <Badge variant="warning">Processing</Badge>
  <Badge variant="info">Editor</Badge>
  <Badge variant="default">Viewer</Badge>
  <Badge variant="primary">Admin</Badge>
  ```

  ### Pagination
  ```jsx
  <Pagination page={page} totalPages={10} onChange={setPage} />
  ```

  ### SearchBar
  ```jsx
  <SearchBar value={query} onChange={setQuery} placeholder="Search users..." />
  ```

  ### Toast (via hook)
  ```jsx
  const { addToast } = useToast()
  addToast('Saved!',   'success')
  addToast('Failed!',  'error')
  addToast('Warning',  'warning')
  addToast('Info msg', 'info')
  ```

  ---

  ## Context / State Management

  ### AuthContext
  ```jsx
  const { user, login, logout } = useAuth()

  // user shape:
  // { id, name, email, role, avatar }

  // login returns true on success, false on failure
  const ok = login('admin@demo.com', 'admin123')
  ```
  To connect a real API, replace the `login()` body in `AuthContext.jsx` with a `fetch`/`axios` call.

  ### ThemeContext
  ```jsx
  const { theme, toggleTheme } = useTheme()
  // theme: 'light' | 'dark'
  // Persisted to localStorage under key 'theme'
  ```

  ### ToastContext
  ```jsx
  const { addToast } = useToast()
  addToast(message, type, duration)
  // type: 'success' | 'error' | 'warning' | 'info'
  // duration: milliseconds (default 3500)
  ```

  ---

  ## Hooks

  ### useCountUp(end, duration, prefix)
  Animates a number from 0 to `end` when the element enters the viewport.
  ```js
  const { ref, value } = useCountUp(9821, 1400)
  // attach ref to the element that should trigger the counter
  ```

  ### useInView(options)
  Returns `{ ref, inView }` — `inView` becomes `true` once the element enters the viewport.
  ```js
  const { ref, inView } = useInView({ threshold: 0.2 })
  ```

  ---

  ## Mock Data

  All data lives in `src/data/mockData.js`:

  | Export | Records | Description |
  |---|---|---|
  | `users` | 20 | Full user profiles with country, plan |
  | `products` | 15 | Products with revenue, ratings |
  | `orders` | 12 | Recent orders with status |
  | `notifications` | 6 | Bell dropdown notifications |
  | `teamMembers` | 4 | Team task progress |
  | `revenueData` | 12 | Monthly revenue/expenses/profit |
  | `trafficData` | 5 | Traffic channel breakdown |
  | `userGrowthData` | 12 | Monthly new users |
  | `categorySalesData` | 4 | Sales per category |
  | `recentActivity` | 8 | Activity feed items |
  | `dashboardStats` | 4 | KPI stat card data |
  | `topCountries` | 5 | Revenue by country |

  To connect real data, replace the mock arrays with API calls (e.g., in `useEffect` inside each page).

  ---

  ## Theming & Customization

  ### Change Brand Color
  Edit `primary` in `tailwind.config.js`:
  ```js
  colors: {
    primary: {
      500: '#your-color',
      600: '#your-darker-color',
      // ...
    }
  }
  ```

  ### Change Font
  Replace the Google Fonts import in `src/index.css` and update `fontFamily.sans` in `tailwind.config.js`.

  ### Add Nav Items
  Edit `navItems` array in `src/components/layout/Sidebar.jsx`:
  ```js
  const navItems = [
    { path: '/reports', icon: FileText, label: 'Reports' },
    // ...
  ]
  ```

  ### Add a New Page
  1. Create `src/pages/MyPage.jsx`
  2. Add route in `App.jsx`
  3. Add nav item in `Sidebar.jsx`

  ---

  ## Animations

  AdminPro ships these Tailwind animation utilities:

  | Class | Effect |
  |---|---|
  | `animate-fade-in` | Fade in from transparent |
  | `animate-slide-up` | Slide up + fade in |
  | `animate-slide-in` | Slide from left + fade in |
  | `animate-slide-down` | Slide from top + fade in |
  | `animate-scale-in` | Scale from 92% + fade in |
  | `animate-bounce-in` | Elastic scale bounce in |
  | `animate-shimmer` | Shimmer loading skeleton |
  | `animate-pulse-soft` | Gentle opacity pulse |
  | `animate-float` | Gentle floating bob |
  | `animate-stagger-1/2/3/4` | Staggered slide-up delays |

  All stagger delays use `animationDelay` inline style for fine control:
  ```jsx
  <div style={{ animationDelay: `${index * 80}ms` }} className="animate-slide-up">
  ```

  ---

  ## Routing

  ```
  /              → redirects to /dashboard
  /login         → LoginPage (public)
  /dashboard     → DashboardPage (protected)
  /users         → UsersPage (protected)
  /products      → ProductsPage (protected)
  /analytics     → AnalyticsPage (protected)
  /settings      → SettingsPage (protected)
  /profile       → ProfilePage (protected)
  *              → redirects to /dashboard
  ```

  All routes under `/` are wrapped in `<ProtectedRoute>` which redirects to `/login` if no auth session exists.

  ---

  ## Demo Credentials

  | Field | Value |
  |---|---|
  | Email | admin@demo.com |
  | Password | admin123 |

  ---

  ## Screenshots

  > Screenshots are found in the `/screenshots` folder (capture after running `npm run dev`).

  | Page | File |
  |---|---|
  | Login | `screenshots/login.png` |
  | Dashboard | `screenshots/dashboard.png` |
  | Users | `screenshots/users.png` |
  | Products | `screenshots/products.png` |
  | Analytics | `screenshots/analytics.png` |
  | Settings | `screenshots/settings.png` |
  | Profile | `screenshots/profile.png` |
  | Dark Mode | `screenshots/dark-mode.png` |
  | Mobile | `screenshots/mobile.png` |

  ### How to capture screenshots manually
  1. Run `npm run dev`
  2. Open `http://localhost:5173` in Chrome
  3. Use Chrome DevTools → `Ctrl+Shift+P` → "Capture full size screenshot"
  4. Save to `/screenshots/`

  ---

  ## Demo Video

  The demo video (`demo/demo.mp4`) walks through:
  - Login animation
  - Dashboard overview with animated stat cards
  - Switching to dark mode
  - Adding/editing/deleting a user
  - Navigating to Analytics
  - Collapsing the sidebar on mobile
  - Toast notifications

  ### How to record the demo video
  Use any screen recording tool:
  - **Windows:** Xbox Game Bar (`Win+G`) or OBS Studio
  - **Mac:** QuickTime Player → New Screen Recording
  - **Cross-platform:** [Loom](https://loom.com), OBS, or Screenity Chrome extension

  Recommended settings: 1920×1080, 60fps, MP4 format.

  ---

  ## FAQ

  **Q: How do I connect a real API?**  
  A: Replace the mock `login()` in `AuthContext.jsx` with your API call, and replace mock arrays in `mockData.js` with `fetch`/`axios` calls inside `useEffect` in each page component.

  **Q: Can I use this with TypeScript?**  
  A: Yes. Rename `.jsx` → `.tsx`, install `@types/react`, and add type annotations.

  **Q: How do I add more chart types?**  
  A: Install Recharts (already included) and create a new component in `src/components/charts/`. Recharts supports Line, Bar, Area, Pie, Radar, Scatter, and more.

  **Q: Is this accessible (a11y)?**  
  A: Core ARIA labels and keyboard navigation are included. For full WCAG 2.1 compliance, add `aria-*` attributes to interactive elements.

  **Q: How do I deploy?**  
  A: Run `npm run build` and deploy the `dist/` folder to Vercel, Netlify, AWS S3, or any static host.

  ---

  ## License

  MIT License — free for personal and commercial use.  
  You may sell products built with AdminPro without attribution.

  ---

  *AdminPro v2.0 · Built with React, Vite & Tailwind CSS*
