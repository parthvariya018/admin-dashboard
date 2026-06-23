# AdminPro v2 — Customer Support Guide

## Before Contacting Support

Please check these resources first — most questions are answered there:

1. `docs/DOCUMENTATION.md` — full API reference, hooks, customization
2. `docs/INSTALLATION_GUIDE.md` — install errors and fixes
3. `CHANGELOG.md` — what changed in each version
4. The FAQ section at the bottom of DOCUMENTATION.md

---

## What IS Supported

✅ Installation help (npm errors, Node version issues)  
✅ Bug reports (genuine code defects vs. expected behaviour)  
✅ Clarifying how a specific component or hook works  
✅ Help understanding the folder structure  
✅ Questions about connecting a real API  
✅ Questions about deploying to Vercel / Netlify / S3  

---

## What is NOT Supported

❌ Custom feature development (adding pages, redesigning components)  
❌ Integrating with a specific third-party library not included  
❌ Fixing issues caused by modifications to the original code  
❌ Converting the template to a different framework (Vue, Angular, Svelte)  
❌ Converting to TypeScript  
❌ General React / JavaScript / Tailwind tutoring  

---

## How to Report a Bug

To get a fast resolution, include the following in your message:

### Bug Report Template

```
Product: AdminPro v2
Purchase Platform: [Gumroad / Payhip / ThemeForest]
Order / Transaction ID: [your ID]

Node version: [output of: node -v]
npm version:  [output of: npm -v]
Browser:      [Chrome 120 / Firefox 121 / Safari 17 / etc.]
OS:           [Windows 11 / macOS 14 / Ubuntu 22.04]

Steps to reproduce:
1.
2.
3.

Expected behaviour:
[what you expected to happen]

Actual behaviour:
[what actually happened]

Console errors (paste from F12 → Console tab):
[paste here]

Screenshots (if UI related):
[attach]
```

---

## Contacting Support

| Channel | Response Time |
|---|---|
| Gumroad / Payhip message | 1–3 business days |
| ThemeForest comments | 1–3 business days |

> Support is provided in **English** only.  
> Support hours: Mon–Fri, 9am–6pm IST (UTC+5:30)

---

## Frequently Asked Questions

### Q: I bought the product — where do I download the latest version?

On **Gumroad/Payhip**: Go to your purchase receipt email → click the download link.  
On **ThemeForest**: Log in → Downloads → find AdminPro → Download.

### Q: Will I get free updates?

Yes. All future v2.x updates are free. Download the latest version from your purchase platform.

### Q: Can I use this on multiple projects?

The **MIT license** allows unlimited personal and commercial use. You can use it on as many projects as you want.

### Q: Can I resell AdminPro itself (as a template)?

No. You may build and sell products *using* AdminPro as the base, but you cannot resell or redistribute the template itself.

### Q: The demo credentials don't work?

Make sure you're entering:
- Email: `admin@demo.com`
- Password: `admin123`

These are hardcoded in `src/context/AuthContext.jsx`.

### Q: Charts are not showing?

Run `npm install` to make sure `recharts` is installed. If still broken, check the browser console (F12) for errors.

### Q: Tailwind classes aren't applying?

1. Make sure you ran `npm install`
2. Check `tailwind.config.js` → `content` paths include `./src/**/*.{js,jsx}`
3. Restart the dev server

### Q: How do I change the logo / brand name?

1. Replace `AdminPro` text in `src/components/layout/Sidebar.jsx` and `src/pages/LoginPage.jsx`
2. Replace the `<Zap>` icon with any Lucide icon
3. Update the `<title>` in `index.html`

### Q: Can I use this with a backend like Laravel / Django / Node.js?

Yes. Run `npm run build` to get a static `dist/` folder and serve it from your backend or a separate CDN. Connect your API by replacing the mock functions in `AuthContext.jsx` and adding `fetch`/`axios` calls in page `useEffect` hooks.

---

*AdminPro v2.0 — Customer Support Guide*
