-- Player profiles.
--
-- `profiles` holds what other players can see after a scan: handle and avatar.
-- `profile_private` holds what only the player (and server code) can see: age
-- range, ghost mode and phone verification. Keeping them apart means a policy
-- mistake on the public table can never leak an age range.

create type public.avatar_style as enum ('mint', 'ocean', 'night', 'gold', 'flame');
create type public.age_band as enum ('13_15', '16_17', '18_plus');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  handle text not null unique
    constraint profiles_handle_format check (handle ~ '^[a-z0-9_]{3,20}$'),
  avatar_style public.avatar_style not null default 'mint',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'Public player identity: handle and avatar. Readable by signed-in users.';

create table public.profile_private (
  id uuid primary key references public.profiles (id) on delete cascade,
  age_band public.age_band not null,
  ghost_mode boolean not null default false,
  phone_verified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.profile_private is 'Private player details. Each player can read only their own row.';

-- Keep updated_at current on every update.
create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create trigger profile_private_set_updated_at
  before update on public.profile_private
  for each row execute function public.set_updated_at();

-- Row level security ---------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.profile_private enable row level security;

-- Start from nothing, then grant only what the app needs. Rows are created by
-- complete_sign_up() below, never by direct inserts.
revoke all on public.profiles from anon, authenticated;
revoke all on public.profile_private from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (handle, avatar_style) on public.profiles to authenticated;

grant select on public.profile_private to authenticated;
grant update (ghost_mode) on public.profile_private to authenticated;

create policy "Signed-in users can read profiles"
  on public.profiles for select
  to authenticated
  using (true);

-- Gold and Flame are earned by playing; the server will unlock them later.
create policy "Players can update their own profile"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()) and avatar_style in ('mint', 'ocean', 'night'));

create policy "Players can read their own private details"
  on public.profile_private for select
  to authenticated
  using (id = (select auth.uid()));

create policy "Players can update their own private details"
  on public.profile_private for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- Sign-up --------------------------------------------------------------------

-- Creates both profile rows in one step for the signed-in user. Anonymous
-- (browse-only) sessions can't pick a handle until they make an account.
create function public.complete_sign_up(
  p_handle text,
  p_avatar_style public.avatar_style,
  p_age_band public.age_band
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_profile public.profiles;
begin
  if v_user_id is null then
    raise exception 'Not signed in' using errcode = '42501';
  end if;

  if coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Create an account to pick a handle' using errcode = '42501';
  end if;

  if p_avatar_style not in ('mint', 'ocean', 'night') then
    raise exception 'That avatar style is still locked' using errcode = '22023';
  end if;

  insert into public.profiles (id, handle, avatar_style)
  values (v_user_id, lower(p_handle), p_avatar_style)
  returning * into v_profile;

  insert into public.profile_private (id, age_band)
  values (v_user_id, p_age_band);

  return v_profile;
end;
$$;

revoke execute on function public.complete_sign_up(text, public.avatar_style, public.age_band) from public, anon;
grant execute on function public.complete_sign_up(text, public.avatar_style, public.age_band) to authenticated;

revoke execute on function public.set_updated_at() from public, anon, authenticated;
