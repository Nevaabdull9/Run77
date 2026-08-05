-- Seasons. Points and leaderboards reset each season; ratings carry over.

create table public.seasons (
  id smallint generated always as identity primary key,
  name text not null unique check (char_length(name) between 2 and 40),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint seasons_dates_in_order check (ends_at > starts_at),
  constraint seasons_no_overlap exclude using gist (tstzrange(starts_at, ends_at) with &&)
);

comment on table public.seasons is 'Ranked seasons. Never overlap. Managed by server code only.';

alter table public.seasons enable row level security;

revoke all on public.seasons from anon, authenticated;
grant select on public.seasons to authenticated;

create policy "Signed-in users can read seasons"
  on public.seasons for select
  to authenticated
  using (true);

-- The season running right now, if any.
create function public.current_season()
returns public.seasons
language sql
stable
set search_path = ''
as $$
  select *
  from public.seasons
  where now() >= starts_at and now() < ends_at
  limit 1;
$$;

revoke execute on function public.current_season() from public, anon;
grant execute on function public.current_season() to authenticated;
