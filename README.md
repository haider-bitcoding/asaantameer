# AsaanTameer — Modern Commercial Contractor Platform

A high-performance, responsive commercial web application built for **AsaanTameer**, a Lahore-based architectural fabrication and renovation contractor. Engineered with **React 19**, **Vite 8**, and **Tailwind CSS**, featuring an industrial editorial design inspired by leading contractor platforms.

---

## 🛠️ Tech Stack & Highlights

- **Frontend**: React 19 (`react`, `react-dom`)
- **Bundler & Build Tool**: Vite 8 (sub-second HMR & optimized production tree-shaking)
- **Styling**: Tailwind CSS + Google Fonts (`Oswald` industrial display & `Inter` body)
- **Asset Pipeline**: 100% WebP next-gen format images (>80% weight reduction)
- **SEO & Metadata**: Semantic HTML5, Schema.org `LocalBusiness` JSON-LD, OpenGraph & Twitter Cards
- **Direct Lead Routing**: Direct pre-filled WhatsApp routing (`wa.me`) bypassing popup blockers

---

## 🔒 Security Architecture (Jamstack)

1. **Zero Attack Surface**: Completely static client-side bundle with no vulnerable server or database backend.
2. **Encrypted Lead Dispatch**: Form inputs are validated on the client and dispatched directly over end-to-end encrypted HTTPS to WhatsApp Business API.
3. **HTTP Security Headers**: Pre-configured in `vercel.json` and `netlify.toml`:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `X-XSS-Protection: 1; mode=block`
   - `Referrer-Policy: strict-origin-when-cross-origin`

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ & npm

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```
Generates an optimized static build in `dist/`.

---

## 🌐 Free Production Deployment

### 1. Vercel (Recommended)
- Connect GitHub repository to [Vercel](https://vercel.com)
- Set Framework preset to **Vite**
- Live with free automated SSL at `https://asaantameer.vercel.app`

### 2. Cloudflare Pages
- Connect GitHub repository to [Cloudflare Pages](https://dash.cloudflare.com)
- Build command: `npm run build`, Output directory: `dist`
- Live at `https://asaantameer.pages.dev`

---

## 📄 License
Private commercial project developed for AsaanTameer.
