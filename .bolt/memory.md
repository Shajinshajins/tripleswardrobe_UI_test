# Project memory

## Product intent & audience

- **Triple S War Board** — e-commerce storefront for jewelry + clothing (sarees, necklaces, etc.).
- v1 release: no backend, no order management, no on-site payment. Checkout = redirect to WhatsApp with product name, ID, price, sizes, quantities pre-filled.
- Core customer features: product browsing, search (name/ID), category + sub-category filters, price/name sorting, product detail modal, cart (session-side only), wishlist with its own drawer/search.
- Back office at `/admin` (also small shield icon bottom-left): owner pastes a published Google Sheet CSV link to sync the catalog; includes column-header instructions, sample CSV, and a "Test a CSV file" validator.
- Primary audience uses mobile heavily; mobile-first design, responsive up to tablets/laptops.

## Brand personality & voice

- Minimalistic, rich, clean — "stylish, not punchy."
- Elegant/premium tone; avoid clutter and loud visuals.

## Visual design & UX direction

- Dark hero with gold accents; serif headline typography for a luxurious feel.
- Two-column product grid on mobile; full-height slide-in drawers for cart and wishlist.
- Product cards: price, offer badges, sold-out state, wishlist heart. Detail view includes size selection.
- WhatsApp enquiry/checkout as a distinct green CTA.
- Mobile-first layout patterns throughout; adapt gracefully to larger screens.
- Stack: React + TypeScript (TSX), Tailwind CSS, Lucide React icons; `@/` path alias for modules.

## Decisions, constraints & rationale

- Google Sheet (published as CSV) is the source of truth for product data; sample products shown as fallback until sheet is connected.
- Sheet columns: id, name, description, price, originalprice, image, category, subcategory, sizes, stock.
- Admin gate is a simple password (`triples2024` placeholder) — user should change before launch.
- Cart is client-side only; WhatsApp number currently a placeholder (+91 98765 43210) to be replaced with the owner's real number.
- Sample product photos fetched and stored for the 8 sample items.

## Open questions & assumptions

- Real WhatsApp number for checkout not yet provided.
- Real Google Sheet URL and final catalog data not yet connected.
- Admin password is placeholder and must be changed before production.
- Assumed the owner (not customers) is the only admin user; no multi-role system beyond this gate so far.