-- Cards by Aniata: Supabase setup
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- It creates customer profiles + orders, locked down so each customer
-- can only ever see and edit their own data.

-- ---------- profiles (saved checkout details) ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  phone       text,
  address     text,
  updated_at  timestamptz default now()
);
alter table public.profiles enable row level security;

drop policy if exists "read own profile"   on public.profiles;
drop policy if exists "insert own profile" on public.profiles;
drop policy if exists "update own profile" on public.profiles;
create policy "read own profile"   on public.profiles for select using (auth.uid() = id);
create policy "insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- ---------- orders (order history) ----------
create table if not exists public.orders (
  id          bigint generated always as identity primary key,
  ref         text not null,
  user_id     uuid references auth.users on delete set null default auth.uid(),
  name        text,
  email       text,
  phone       text,
  delivery    text,
  address     text,
  notes       text,
  items       jsonb not null,
  total       numeric(10,2) not null,
  status      text not null default 'Received',   -- Aniata edits this in the Table Editor
  created_at  timestamptz default now()
);
alter table public.orders enable row level security;

drop policy if exists "read own orders"   on public.orders;
drop policy if exists "insert own orders" on public.orders;
create policy "read own orders"   on public.orders for select using (auth.uid() = user_id);
-- customers can create their own orders, but can't set the status themselves
create policy "insert own orders" on public.orders for insert with check (auth.uid() = user_id and status = 'Received');
-- no update/delete policies: only Aniata (dashboard) can change orders

-- ---------- create a profile automatically on sign-up ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
