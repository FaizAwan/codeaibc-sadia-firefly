# StoreBuilder — Online Store Builder (static demo)

A complete online-store-builder front end in plain HTML, CSS and JavaScript. No framework, no server, no build step: double-click `index.html`.

## What is inside
- **Marketing site**: Home, About, Features, Services, Contact Us, Pricing (Basic PKR 6,000/month). SEO meta tags, Open Graph/Twitter cards and JSON-LD (Organization, Product, FAQ) are in `index.html`.
- **Admin app**: Dashboard + 30 modules, each with Create, Read (list with search, filter, sort, pagination, detail view), Update, Delete, form validation, confirm-before-delete, empty states and success/error toasts.
- **Protected records** (Orders, Payments, Returns, Subscriptions, Subscription Payments): never erased — only Cancel / Reverse with a required reason.
- **Audit log**: written automatically by `js/data.js`, read-only screen.
- **Roles**: store owner, staff, customer and super admin. Customers see only the storefront; the super admin gets the cross-tenant panel and tenant switcher.
- **Storefront**: customer view with cart, coupons, shipping zones and checkout (creates real Order + Payment records; COD or demo card — no real card data).
- **Super admin panel** and tenant switcher. Every record carries a `tenantId`; all queries filter by it inside `js/data.js`, so one store can never see another store's data.
- **Dashboard**: totals computed from real data, printable report, JSON export/import.
- **"Do you want to make this DYNAMIC?"** banner + header button → upgrade page explaining the Python + PostgreSQL path.

## Folder structure
```
index.html        app shell (SEO meta + JSON-LD)
css/style.css     design system (tokens, layout, print styles)
js/modules.js     definition of all 30 modules (fields, columns, rules)
js/seed.js        realistic demo data for two tenants
js/data.js        the ONLY file touching localStorage (list/get/create/update/remove)
js/ui.js          toasts, modals, formatting helpers
js/crud.js        generic CRUD engine used by every module
js/dashboard.js   KPIs, printable report, export/import
js/storefront.js  customer shop, cart, checkout
js/pages.js       marketing, pricing, login/signup, dynamic page, super admin
js/app.js         router, session, sidebar, role rules
```

## Beginner test guide (do this in order)
1. **Read**: open the app → login (role "Store owner", tenant "Lahore Threads", any password) → Dashboard shows totals.
2. **Create**: Products → "+ New Product" → fill name, SKU, price → Create → it appears in the list.
3. **Read/search/sort**: type in Search; click a column header to sort; click a row to open the detail view.
4. **Update**: open the product → Edit → change price → Save changes → list shows the new price.
5. **Delete**: open any product → Delete → confirm → it disappears. An audit entry is written.
6. **Protected delete**: Orders → open an order → "Cancel" → a reason is required → status changes, the record stays.
7. **Audit log**: open it — every action above is listed; there are no create/edit buttons.
8. **Tenant isolation**: switch tenant (super admin login) → the product you created under Lahore Threads is not visible under Karachi Kicks.
9. **Customer role**: login → role "Customer" → you land in the storefront only; typing an admin URL shows a friendly message.
10. **Storefront**: sidebar → "View storefront" → add to cart → apply coupon `SUMMER10` → place order → it appears in Orders.
11. **Reports**: Dashboard → "Print report" (print dialog), "Export JSON" (backup file), "Import JSON" to restore.

## Notes
- Data lives only in this browser (localStorage). Use Export JSON as a backup.
- Demo only: no real passwords or card details are collected.
- Next step for production: Flask/FastAPI + PostgreSQL; replace the functions in `js/data.js` with API calls.