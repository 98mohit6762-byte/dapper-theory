# Dapper Theory — Master Edition

A premium editorial men's style website with the original pages and added interactive tools.

## Included
- Home, Collections, Style Lab, Guides, Journal, About, Contact, Privacy, Disclosure and 404 pages.
- Interactive 3D mannequin in `mannequin.html` (Three.js geometry; drag to rotate, scroll to zoom, change colours).
- Virtual Try-On preview in `virtual-try-on.html` (upload a photo, adjust a garment overlay, export a PNG preview).
- Browser-local admin demo in `admin.html` (add/remove catalog entries and export JSON).
- Four locally bundled fashion editorial images in `assets/images/`.
- Responsive styling, SEO basics, `robots.txt` and `sitemap.xml`.

## Important limitations — read before publishing
1. **3D mannequin:** a real interactive 3D scene, but the mannequin is procedurally assembled from geometric shapes; it is not a photorealistic scanned model or garment simulation. Three.js loads from a CDN, so the 3D page needs an internet connection.
2. **Virtual try-on:** a local image-overlay preview only. It is not AI-powered body tracking, cloth simulation, size prediction, or a true fit preview. The uploaded photo is handled in the browser by this page.
3. **Admin dashboard:** demo-only localStorage workspace. The demo passcode is `DAPPER2026` (visible in the page source). This is not secure authentication and changes do not publish to the public website. Do not store personal/customer data. A production dashboard needs a secure server, database, and server-side authentication.
4. **Storefront status:** `shop.html` adds a sample product catalogue, category/price/brand filters, and a browser-local shopping bag. The catalogue uses illustrative products, prices and imagery only; it is not connected to real inventory, supplier feeds, order storage, shipping, tax calculation, or a payment gateway. Checkout is intentionally disabled until a secure backend and payment provider are configured.
5. The bundled editorial images are generated visual assets. Replace them with properly licensed brand/product photography before commercial use if required.
6. Contact email, sitemap domain, and robots sitemap URL still contain placeholders. Replace `REPLACE-WITH-YOUR-EMAIL` and `YOUR-DOMAIN-HERE` with the final details before publishing.
7. Some supporting article imagery may still reference Unsplash remotely; the main hero and collection imagery use the bundled local files.
8. Legal pages are starter copy and should be reviewed before adding analytics, ads, affiliate links, newsletters, or user accounts.

## Run locally
Open `index.html` in a browser for the static pages. For the 3D module, use a local static server (for example VS Code Live Server) because browsers may restrict ES modules on `file://` URLs. GitHub Pages also serves it correctly when the site is deployed.

## Deploy
Upload the contents of this folder to the root of the `main` branch of your GitHub Pages repository. This ZIP has not been published to GitHub automatically.
