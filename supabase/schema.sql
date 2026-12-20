-- TaxScholar database schema. Run once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Safe to re-run (uses IF NOT EXISTS / DROP POLICY IF EXISTS).

create extension if not exists pgcrypto;

-- Profiles -------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, firm_name text,
  created_at timestamptz not null default now()
);
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, firm_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'firm_name')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Subscriptions (written ONLY by the verified Stripe webhook using the service role) ---
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null check (plan in ('solo','pro','firm')),
  status text not null default 'active',
  stripe_customer_id text, stripe_session_id text, amount_cents integer,
  current_period_end timestamptz,
  updated_at timestamptz not null default now()
);

-- Usage ----------------------------------------------------------------
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('research','workflow')),
  created_at timestamptz not null default now()
);
create index if not exists usage_events_user_idx on public.usage_events(user_id, created_at desc);

-- Projects, threads, messages, files, documents -----------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, client_name text, notes text,
  created_at timestamptz not null default now()
);
create table if not exists public.threads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null, focus text not null default 'federal',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')),
  content text not null, sources jsonb not null default '[]'::jsonb,
  file_ids uuid[] not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists messages_thread_idx on public.messages(thread_id, created_at);
create table if not exists public.files (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  name text not null, path text not null, mime text, size bigint,
  created_at timestamptz not null default now()
);
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  kind text not null, title text not null,
  inputs jsonb not null default '{}'::jsonb, content text not null,
  created_at timestamptz not null default now()
);

-- Contact form (anyone may submit; nobody can read through the API) ---------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, topic text, message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security -----------------------------------------------------
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.usage_events enable row level security;
alter table public.projects enable row level security;
alter table public.threads enable row level security;
alter table public.messages enable row level security;
alter table public.files enable row level security;
alter table public.documents enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "own profile read" on public.profiles;
drop policy if exists "own profile update" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "own subscription read" on public.subscriptions;
create policy "own subscription read" on public.subscriptions for select using (auth.uid() = user_id);

drop policy if exists "own usage read" on public.usage_events;
drop policy if exists "own usage insert" on public.usage_events;
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.usage_events for insert with check (auth.uid() = user_id);

do $$ declare t text; begin
  foreach t in array array['projects','threads','messages','files','documents'] loop
    execute format('drop policy if exists "own %1$s all" on public.%1$s', t);
    execute format('create policy "own %1$s all" on public.%1$s for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop;
end $$;

drop policy if exists "anyone can send contact" on public.contact_messages;
create policy "anyone can send contact" on public.contact_messages for insert to anon, authenticated with check (true);

-- Private storage bucket for client files --------------------------------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('client-files', 'client-files', false, 10485760) on conflict (id) do nothing;

drop policy if exists "own files read" on storage.objects;
drop policy if exists "own files insert" on storage.objects;
drop policy if exists "own files delete" on storage.objects;
create policy "own files read" on storage.objects for select using (bucket_id = 'client-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files insert" on storage.objects for insert with check (bucket_id = 'client-files' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "own files delete" on storage.objects for delete using (bucket_id = 'client-files' and (storage.foldername(name))[1] = auth.uid()::text);

-- Manual (trusted admin) plan activation, if you ever need it:
-- insert into public.subscriptions (user_id, plan, status) values ('<USER UUID>', 'pro', 'active')
--   on conflict (user_id) do update set plan = excluded.plan, status = excluded.status, updated_at = now();
