# AsaanTameer website

A React and Vite website for AsaanTameer's renovation, fabrication and installation services in Lahore. Tailwind styles compile into the production bundle.

## Local development

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+ on a newer line.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Publish `dist/` to a static host. Vercel and Netlify settings are included. The canonical URL, social preview links, structured data, and sitemap currently use `https://asaantameer.vercel.app/`. If the public domain changes, update those URLs in `index.html`, `public/robots.txt`, and `public/sitemap.xml` before deploying.

## Updating the site

- Edit company details, services, testimonials, service areas, and project listings in `src/data/companyData.js`.
- Store site photos in `public/images/`. Project cards use WebP images.
- The estimate form builds a prefilled WhatsApp message in the visitor's browser. The visitor reviews and sends the message in WhatsApp. The site has no backend or database.
