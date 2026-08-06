-- Courts.
--
-- Seeded from OpenStreetMap or added by a player standing at the court. A
-- player-added court stays `pending` until three different players have played
-- there. Who added a court is kept out of this table (it would reveal where a
-- player has been) and will live in court_submissions.

create extension if not exists postgis with schema extensions;

create type public.court_status as enum ('seeded', 'pending', 'verified', 'hidden');
create type public.court_source as enum ('osm', 'player');

create table public.courts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 80),
  location extensions.geography(point, 4326) not null,
  -- Optional drawn outline; without one, the court counts as a circle.
  boundary extensions.geography(polygon, 4326),
  boundary_radius_m smallint not null default 60 check (boundary_radius_m between 20 and 300),
  is_indoor boolean not null default false,
  has_lights boolean,
  hoop_count smallint check (hoop_count between 1 and 20),
  is_private boolean not null default false,
  status public.court_status not null default 'pending',
  source public.court_source not null,
  osm_id bigint unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint courts_osm_id_matches_source check ((source = 'osm') = (osm_id is not null))
);

comment on table public.courts is 'Basketball courts. Players see only public seeded or verified courts.';

create index courts_location_idx on public.courts using gist (location);
create index courts_status_idx on public.courts (status) where not is_private;

create trigger courts_set_updated_at
  before update on public.courts
  for each row execute function public.set_updated_at();

alter table public.courts enable row level security;

revoke all on public.courts from anon, authenticated;
grant select on public.courts to authenticated;

-- Private and home courts are never shown, and pending courts stay hidden until verified.
create policy "Signed-in users can read public courts"
  on public.courts for select
  to authenticated
  using (status in ('seeded', 'verified') and not is_private);

-- Courts within a radius of a point, nearest first. Runs with the caller's
-- permissions, so the policy above still applies.
create function public.courts_nearby(
  p_lat double precision,
  p_lng double precision,
  p_radius_m integer default 5000
)
returns table (
  id uuid,
  name text,
  lat double precision,
  lng double precision,
  distance_m double precision,
  is_indoor boolean,
  has_lights boolean,
  hoop_count smallint,
  status public.court_status
)
language sql
stable
security invoker
set search_path = ''
as $$
  with origin as (
    select extensions.st_setsrid(extensions.st_makepoint(p_lng, p_lat), 4326)::extensions.geography as point
  )
  select
    c.id,
    c.name,
    extensions.st_y(c.location::extensions.geometry) as lat,
    extensions.st_x(c.location::extensions.geometry) as lng,
    extensions.st_distance(c.location, origin.point) as distance_m,
    c.is_indoor,
    c.has_lights,
    c.hoop_count,
    c.status
  from public.courts c, origin
  where extensions.st_dwithin(c.location, origin.point, least(greatest(p_radius_m, 100), 50000))
  order by distance_m
  limit 100;
$$;

revoke execute on function public.courts_nearby(double precision, double precision, integer) from public, anon;
grant execute on function public.courts_nearby(double precision, double precision, integer) to authenticated;
