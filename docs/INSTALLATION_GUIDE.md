# AdminPro v2 — Installation Guide

## System Requirements

| Tool | Required Version | Check Command |
|---|---|---|
| Node.js | ≥ 18.0.0 | `node -v` |
| npm | ≥ 9.0.0 | `npm -v` |
| Git (optional) | any | `git --version` |

---

## Step 1 — Get the Files

### Option A — From Gumroad / Payhip (ZIP download)

1. Download the ZIP file from your purchase receipt
2. Extract it to your desired folder
3. Open a terminal in that folder

### Option B — From ThemeForest

1. Log in to ThemeForest and go to **Downloads**
2. Find AdminPro → click **Download** → choose **Installable files only**
3. Extract the ZIP
4. The source code is inside the `admin-dashboard/` folder

---

## Step 2 — Install Dependencies

```bash
cd admin-dashboard
npm install
```

This installs:
- React 19, React DOM 19
- React Router 7
- Recharts 3
- Lucide React
- clsx
- Vite 8 + Tailwind CSS 3 (dev dependencies)

Expected output:
```
added 181 packages, audited 181 packages in 13s
found 0 vulnerabilities
```

---

## Step 3 — Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v8.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Open **http://localhost:5173** in your browser.

---

## Step 4 — Login

Use the pre-filled demo credentials:

| Field | Value |
|---|---|
| Email | `admin@demo.com` |
| Password | `admin123` |

---

## Step 5 — Build for Production

```bash
npm run build
```

Output:
```
dist/index.html          0.47 kB
dist/assets/index.css   40.99 kB
dist/assets/index.js  1313.64 kB
✓ built in 2.6s
```

Production files are in the `dist/` folder — deploy them to any static hosting.

---

## Common Issues & Fixes

### `npm install` fails with Node version error

```bash
# Check your Node version
node -v

# If below 18, upgrade using nvm:
nvm install 18
nvm use 18
npm install
```

### Port 5173 already in use

```bash
# Run on a different port
npm run dev -- --port 3000
```

### Tailwind styles not loading

Make sure `tailwind.config.js` content paths include your files:
```js
content: ['./index.html', './src/**/*.{js,jsx}']
```

Then restart the dev server.

### Blank page after `npm run build` + deploy

Set the correct `base` in `vite.config.js` if deploying to a sub-path:
```js
export default defineConfig({
  base: '/admin/',   // if hosted at yourdomain.com/admin/
})
```

### `ENOENT` or missing module error

Delete `node_modules` and reinstall:
```bash
# Windows
rmdir /s /q node_modules
npm install

# Mac / Linux
rm -rf node_modules
npm install
```

---

## Deployment Targets

| Platform | Command |
|---|---|
| Vercel | `npx vercel --prod` |
| Netlify | drag `dist/` to Netlify dashboard |
| GitHub Pages | `npm run build` → push `dist/` to `gh-pages` branch |
| AWS S3 | `aws s3 sync dist/ s3://your-bucket` |
| Docker | See `DOCUMENTATION.md` → Deployment section |
| Any VPS/cPanel | Upload contents of `dist/` to `public_html/` |

---

## Environment Variables (Optional)

Create a `.env` file in the project root to configure API endpoints:

```env
VITE_API_BASE_URL=https://api.yourapp.com
VITE_APP_NAME=AdminPro
```

Access in code:
```js
const apiUrl = import.meta.env.VITE_API_BASE_URL
```

> Note: `.env` files are not included in the package. Never commit secrets to `.env`.

---

*Installation Guide — AdminPro v2.0*
