# Firefly Handicrafts — handmade crochet store (static demo)

An online store for **Firefly Handicrafts** (handmade crochet toys, decor and baby gifts) in plain HTML, CSS and JavaScript. No framework, no server, no build step: double-click `index.html`.

## What is inside
- **Public shop**: visitors browse products, add to cart, apply coupons and check out **without logging in** (guest orders land in the Firefly Handicrafts tenant). COD or demo card — no real card data.
- **Product images**: each product ships with an original built-in SVG illustration. Pinterest photos are copyrighted and cannot be hotlinked — open **Products → Edit → Image URL** and paste your own photo URL to replace an illustration.
- **Marketing pages**: Home, Our story, What we make, Services, Contact, Collections & pricing. SEO meta tags, Open Graph/Twitter cards and JSON-LD (Store, Products, FAQ) are in `index.html`.
- **Admin back office**: Dashboard + 30 modules, each with Create, Read (search, filter, sort, pagination, detail), Update, Delete, validation, confirm-before-delete, empty states and toasts.
- **Protected records** (Orders, Payments, Returns, Subscriptions): never erased — only Cancel / Reverse with a required reason.
- **Audit log**: written automatically by `js/data.js`, read-only screen.
- **Roles**: store owner, staff, customer, super admin. Customers see only the shop; the super admin gets the cross-tenant panel and tenant switcher.
- **Tenant isolation**: every record carries a `tenantId`; all queries filter by it inside `js/data.js` (Firefly Handicrafts and Indigo Pottery Studio never see each other's data).
- **Dashboard**: totals computed from real data, printable report, JSON export/import.
- **"Do you want to make this DYNAMIC?"** page explaining the Python + PostgreSQL upgrade path.

## Folder structure
```
index.html        app shell (SEO meta + JSON-LD)
css/style.css     design system (tokens, layout, print styles)
js/modules.js     definition of all 30 modules (fields, columns, rules)
js/seed.js        demo data: Firefly Handicrafts + Indigo Pottery Studio
js/data.js        the ONLY file touching localStorage (list/get/create/update/remove)
js/ui.js          toasts, modals, formatting helpers
js/crud.js        generic CRUD engine used by every module
js/dashboard.js   KPIs, printable report, export/import
js/storefront.js  public shop, cart, checkout
js/pages.js       marketing pages, login/signup, dynamic page, super admin
js/app.js         router, session, sidebar, role rules
```

## Beginner test guide (do this in order)
1. **Shop as a guest**: open the app → sidebar "Shop" (no login needed) → 7 crochet products with illustrations.
2. **Buy**: add the Amigurumi Bunny to the cart → coupon `FIREFLY10` (10% off, min PKR 1,500) → choose shipping → fill name/phone/address → Place order.
3. **See the order**: Login (role "Store owner", tenant "Firefly Handicrafts", any password) → Orders → your order is there; Payments too.
4. **Create**: Products → "+ New Product" → fill name, SKU, price, paste an image URL → Create.
5. **Read/search/sort**: type in Search; click a column header to sort; click a row for the detail view.
6. **Update / Delete**: Edit a product's price; Delete a product with confirmation. Every action lands in the Audit Log.
7. **Protected delete**: Orders → open an order → "Cancel" → a reason is required → status changes, the record stays.
8. **Tenant isolation**: super admin login → switch tenant to "Indigo Pottery Studio" → Firefly's crochet toys are not there.
9. **Reports**: Dashboard → "Print report", "Export JSON" (backup), "Import JSON" to restore.

## Notes
- Data lives only in this browser (localStorage). Use Export JSON as a backup.
- Demo only: no real passwords or card details are collected.
- Product photos: replace the built-in SVG illustrations with your own images via the product **Image URL** field (Pinterest images are copyrighted — use photos you own or have permission to use).
- Next step for production: Flask/FastAPI + PostgreSQL; replace the functions in `js/data.js` with API calls.