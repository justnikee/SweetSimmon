# SweetSimmon

A Next.js skincare storefront with a Supabase Postgres catalog, Supabase Auth, and Stripe Checkout.

## Local development

Use Node.js 22 LTS and npm. Copy the example environment file and supply values for a development Supabase project and Stripe test mode.

```sh
cp .env.example .env.local
npm ci
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Server-only Supabase Postgres connection for Prisma. Use the project’s pooler connection when required by the deployment. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase publishable or legacy anon key. |
| `STRIPE_SECRET_KEY` | Server-only Stripe secret key. Use a test key for development and preview. |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for the webhook endpoint that delivers events to this environment. |

In Supabase Auth, allow the app’s `/auth/callback` URL for each environment used for Google sign-in, email confirmation, and password recovery. Enable Google in Supabase if the store offers that option. Browser API calls use relative paths and checkout redirects return to the host that started checkout.

Run the verification commands before release.

```sh
npm run lint
npm run typecheck
npm run build
```

## Existing database

The repo's original Prisma migrations cover the early catalog. The deployed Supabase project also owns the later catalog columns, customer tables, and Auth schema. For a new environment, start with a schema export of the existing project, or restore a Supabase backup, to establish the full schema. `npm run seed` adds one demo product to an already initialized development catalog.

After verifying authenticated checkout and accounts on a preview, deploy the updated app and apply [the customer-table permissions migration](supabase/migrations/20261202160000_restrict_customer_tables.sql) in Supabase. This migration requires a project role with permission to alter the tables. The server uses its private Postgres role for customer data, and the browser uses the authenticated application routes. Verify that accounts still load and that public Supabase API roles cannot read the customer tables or write directly to the catalog.

Apply [the order-read indexes](supabase/migrations/20261202163000_index_order_reads.sql) to support order history and order-item lookups as those tables grow.

## Stripe verification

Point the test webhook at `/api/stripe/webhook` and subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, and `checkout.session.async_payment_failed`. Test a checkout with a signed-in test user, then redeliver its event and confirm only one order appears. Confirm the order is visible only to its owner. If an unpaid Checkout session is open from the previous release, reconcile it in Stripe before rollout. The new handler records new orders only from sessions created with server-verified ownership.

Shopping prices use USD and checkout is one-time. The catalog can still store subscription fields for a future Stripe subscription integration.
