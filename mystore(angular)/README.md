# MyStore

MyStore is a single-page Angular e-commerce app.

Users can:
- Browse products from an external API
- View product details
- Add products to cart from list or detail pages
- Update/remove cart items
- Complete checkout with form validation
- See an order confirmation page after successful submit

## Tech Stack
- Angular (standalone components)
- Angular Router
- Angular Forms (`ngModel`)
- RxJS
- External product APIs (`fakestoreapi.com` with fallback)

## Installation
```bash
npm install
```

## Run Locally
```bash
ng serve --port 3000
```

Open:
- `http://localhost:3000`

## Main Routes
- `/products` - Product list
- `/product/:id` - Product detail
- `/cart` - Cart + checkout form
- `/order-confirmation` - Success page after checkout

## Checkout Validation
- Full name: required, min length 3
- Address: required, min length 6
- Credit card: required, 16 digits

## Notes
- Navigation is SPA-style via Angular routing (no full page reload).
- Cart state is shared through a service.
