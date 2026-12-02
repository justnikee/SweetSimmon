create index if not exists orders_profile_created_id_idx
  on public.orders (profile_id, created_at desc, id desc);

create index if not exists order_items_order_created_id_idx
  on public.order_items (order_id, created_at, id);
