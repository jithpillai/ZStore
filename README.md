# ZeroTo5 Store

A Next.js storefront with MongoDB, credentials-based authentication, Cloudinary product images, and Razorpay checkout.

## Requirements

- Node.js 22 (Node 20.19 or newer is supported)
- npm
- A MongoDB database
- Cloudinary credentials for admin image uploads
- Razorpay test credentials for checkout

If you use `nvm`, run:

```bash
nvm use
```

## Local setup

Install the locked dependencies:

```bash
npm ci
```

Configure the existing environment variables in `.env`, then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For local authentication, set `NEXTAUTH_URL=http://localhost:3000`.

## Validation

```bash
npm run lint
npm run build
# or run both
npm run check
```

## Database seeding

`/api/seed` deletes existing users and products before inserting the sample records from `utils/data.js`. Do not call it against a database containing data you want to keep.
