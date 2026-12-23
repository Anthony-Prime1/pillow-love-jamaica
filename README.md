# Pillow Love Jamaica

Static pillow storefront with a Christmas promotion, product filters, local favourites, a downloadable order photo and WhatsApp ordering.

## Run locally

Run `python3 -m http.server 3000` from this directory and open http://localhost:3000. No build or dependency installation is required. Use HTTPS for mobile file sharing.

## Update the shop

- Edit the product names, print descriptions and WhatsApp number in `shop.js`. The first four products are heart pillows.
- Match each product to its zero-based image filename, from `pillow0.webp` to `pillow11.webp`. Verify the recreated product images against the merchandise before launching.
- Keep prices in `index.html` and `shop.js` consistent, including order totals and the image export.
- The WhatsApp link opens a draft. Customers can share the image separately or save and attach it. The site does not process payments or store orders on a server.
