# Internal Portal

A portal for viewing orders, transactions (e.g. Stripe, bank), and managing profile/settings.

## Features

- **Login** – Sign in with email and password
- **Change password** – Update password from Settings
- **Dashboard** – Orders paid count, orders unpaid count, total paid amount, unpaid amount
- **Orders** – Order list with status and amounts
- **Transactions** – List of transactions from banks or payment channels (Stripe, etc.)
- **Settings** – View login email, edit profile (display name), change password

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

**Demo login:** `admin@company.com` / `demo123`

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS

## Project structure

- `app/(portal)/` – Authenticated pages (dashboard, orders, transactions, settings) with sidebar layout
- `app/login/` – Login page
- `app/logout/` – Clears session and redirects to login
- `components/` – Shared UI (e.g. Sidebar)
- `lib/` – Types, mock data, auth helpers

Auth is currently client-side (localStorage) for demo. Replace with your backend (e.g. NextAuth, API + JWT) and wire orders/transactions to your APIs or database.
