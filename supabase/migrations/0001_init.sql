-- nachfolger.jetzt — initial schema, RLS, storage policies

-- Profiles (1:1 with auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  role text not null check (role in ('owner', 'buyer')),
  display_name text,
  buyer_intro text,
  has_capital boolean,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  business_name text not null,
  branch text not null,
  state text not null,
  city text not null,
  founded_year int,
  employee_range text not null,
  revenue_range text not null,
  handover_timeframe text not null,
  teaser text not null,
  story text not null,
  successor_wishes text,
  hero_image_url text,
  gallery_image_urls text[] not null default '{}',
  display_mode text not null check (display_mode in ('full_name', 'first_name', 'anonymous')),
  status text not null default 'draft' check (status in ('draft', 'live', 'paused', 'closed')),
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index listings_status_idx on public.listings (status);
create index listings_owner_idx on public.listings (owner_id);
create index listings_branch_state_idx on public.listings (branch, state);

alter table public.listings enable row level security;

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  buyer_id uuid not null references public.profiles (id) on delete cascade,
  message text not null,
  status text not null default 'sent' check (status in ('sent', 'read', 'replied', 'declined')),
  created_at timestamptz not null default now()
);

create index inquiries_listing_idx on public.inquiries (listing_id);
create index inquiries_buyer_idx on public.inquiries (buyer_id);

alter table public.inquiries enable row level security;

-- New user: profile from auth metadata
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  r text;
begin
  r := coalesce(new.raw_user_meta_data->>'role', 'buyer');
  if r not in ('owner', 'buyer') then
    r := 'buyer';
  end if;
  insert into public.profiles (id, role, display_name)
  values (
    new.id,
    r,
    new.raw_user_meta_data->>'display_name'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- Updated_at
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger listings_updated_at
  before update on public.listings
  for each row
  execute function public.set_updated_at();

-- View counter (no arbitrary field updates)
create or replace function public.increment_listing_views(target uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.listings
  set view_count = view_count + 1
  where id = target
    and status = 'live';
end;
$$;

grant execute on function public.increment_listing_views(uuid) to anon, authenticated;

-- RLS: profiles
create policy "Select own or inquiry counterpart"
  on public.profiles
  for select
  using (
    auth.uid() = id
    or exists (
      select 1
      from public.inquiries i
      join public.listings l on l.id = i.listing_id
      where
        (i.buyer_id = auth.uid() and l.owner_id = profiles.id)
        or (i.buyer_id = profiles.id and l.owner_id = auth.uid())
    )
  );

create policy "Insert own profile (handled by trigger)"
  on public.profiles
  for insert
  with check (auth.uid() = id);

create policy "Update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- RLS: listings
create policy "Read live or own listings"
  on public.listings
  for select
  using (status = 'live' or auth.uid() = owner_id);

create policy "Insert own listing"
  on public.listings
  for insert
  with check (auth.uid() = owner_id);

create policy "Update own listing"
  on public.listings
  for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Delete own listing"
  on public.listings
  for delete
  using (auth.uid() = owner_id);

-- RLS: inquiries
create policy "Participants read inquiries"
  on public.inquiries
  for select
  using (
    auth.uid() = buyer_id
    or exists (select 1 from public.listings l where l.id = listing_id and l.owner_id = auth.uid())
  );

create policy "Buyers create inquiries to live listings"
  on public.inquiries
  for insert
  with check (
    auth.uid() = buyer_id
    and exists (select 1 from public.listings l where l.id = listing_id and l.status = 'live')
  );

create policy "Participants update inquiry"
  on public.inquiries
  for update
  using (
    auth.uid() = buyer_id
    or exists (select 1 from public.listings l where l.id = listing_id and l.owner_id = auth.uid())
  )
  with check (
    auth.uid() = buyer_id
    or exists (select 1 from public.listings l where l.id = listing_id and l.owner_id = auth.uid())
  );

-- Storage: listing images
insert into storage.buckets (id, name, public)
values ('listing_images', 'listing_images', true)
on conflict (id) do nothing;

create policy "Public read listing images"
  on storage.objects
  for select
  using (bucket_id = 'listing_images');

create policy "Owners upload to own folder"
  on storage.objects
  for insert
  with check (
    bucket_id = 'listing_images'
    and auth.uid() is not null
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Owners update own files"
  on storage.objects
  for update
  using (
    bucket_id = 'listing_images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Owners delete own files"
  on storage.objects
  for delete
  using (
    bucket_id = 'listing_images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
