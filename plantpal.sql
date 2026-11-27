create extension if not exists "pgcrypto";

create type public.user_role as enum ('customer', 'nursery');
create type public.order_status as enum ('Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled');
create type public.payment_status as enum ('Pending', 'Paid', 'Refunded');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.user_role not null default 'customer',
  phone text,
  created_at timestamptz not null default now()
);

create table public.nurseries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.users(id) on delete cascade,
  name text not null,
  description text,
  location text,
  phone text,
  opening_hours text,
  logo_url text,
  cover_url text,
  created_at timestamptz not null default now()
);

create table public.categories (
  id serial primary key,
  name text not null unique
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  nursery_id uuid not null references public.nurseries(id) on delete cascade,
  category_id integer references public.categories(id),
  name text not null,
  description text,
  price numeric(10,2) not null check (price >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  image_url text,
  sunlight text,
  watering text,
  available boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.users(id),
  delivery_address text not null,
  subtotal numeric(10,2) not null,
  delivery_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  payment_status public.payment_status not null default 'Pending',
  status public.order_status not null default 'Pending',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  nursery_id uuid not null references public.nurseries(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price >= 0)
);

create table public.plant_diagnoses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.users(id) on delete cascade,
  plant_type text,
  symptoms text,
  image_url text,
  result jsonb,
  disclaimer text not null,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.users(id) on delete cascade,
  nursery_id uuid references public.nurseries(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  check (nursery_id is not null or product_id is not null)
);

alter table public.users enable row level security;
alter table public.nurseries enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.plant_diagnoses enable row level security;
alter table public.reviews enable row level security;

create policy "Users read own profile" on public.users for select using (auth.uid() = id);
create policy "Users update own profile" on public.users for update using (auth.uid() = id);
create policy "Users insert own profile" on public.users for insert with check (auth.uid() = id);

create policy "Public can read nurseries" on public.nurseries for select using (true);
create policy "Nursery owners manage their nursery" on public.nurseries for all
  using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "Public can read categories" on public.categories for select using (true);
create policy "Public can read available products" on public.products for select
  using (available = true);
create policy "Nursery owners manage their products" on public.products for all
  using (exists (select 1 from public.nurseries n where n.id = nursery_id and n.owner_id = auth.uid()))
  with check (exists (select 1 from public.nurseries n where n.id = nursery_id and n.owner_id = auth.uid()));

create policy "Customers read own orders" on public.orders for select using (auth.uid() = customer_id);
create policy "Customers create own orders" on public.orders for insert with check (auth.uid() = customer_id);
create policy "Nursery owners read relevant orders" on public.orders for select using (
  exists (
    select 1 from public.order_items oi
    join public.nurseries n on n.id = oi.nursery_id
    where oi.order_id = public.orders.id and n.owner_id = auth.uid()
  )
);
create policy "Nursery owners update relevant orders" on public.orders for update using (
  exists (
    select 1 from public.order_items oi
    join public.nurseries n on n.id = oi.nursery_id
    where oi.order_id = public.orders.id and n.owner_id = auth.uid()
  )
) with check (
  exists (
    select 1 from public.order_items oi
    join public.nurseries n on n.id = oi.nursery_id
    where oi.order_id = public.orders.id and n.owner_id = auth.uid()
  )
);

create policy "Customers read own order items" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid())
);
create policy "Customers create own order items" on public.order_items for insert with check (
  exists (select 1 from public.orders o where o.id = order_id and o.customer_id = auth.uid())
);
create policy "Nursery owners read own order items" on public.order_items for select using (
  exists (select 1 from public.nurseries n where n.id = nursery_id and n.owner_id = auth.uid())
);

create policy "Customers manage own diagnoses" on public.plant_diagnoses for all
  using (auth.uid() = customer_id) with check (auth.uid() = customer_id);

create policy "Public can read reviews" on public.reviews for select using (true);
create policy "Customers manage own reviews" on public.reviews for all
  using (auth.uid() = customer_id) with check (auth.uid() = customer_id);

insert into public.categories (name) values
  ('Indoor Plants'), ('Outdoor Plants'), ('Succulents'), ('Flowers'), ('Trees')
on conflict do nothing;
