begin;

alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- The application accesses customer tables through its authenticated server routes.
revoke all on table public.profiles, public.orders, public.order_items
  from public, anon, authenticated;

revoke insert, update, delete, truncate, references, trigger
  on table public."Product", public."Category"
  from public, anon, authenticated;

commit;
