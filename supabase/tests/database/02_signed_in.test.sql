-- Signed-in players see only what they should, and can change only their own
-- allowed fields.
begin;
select plan(20);

-- Fixtures (as the database owner) ------------------------------------------

-- Start from a known state, whatever the seed file loaded. Rolled back at the end.
delete from public.courts;
delete from public.seasons;

insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'player.a@example.com'),
  ('22222222-2222-2222-2222-222222222222', 'player.b@example.com'),
  ('33333333-3333-3333-3333-333333333333', null);

insert into public.seasons (name, starts_at, ends_at)
values ('Test season', now() - interval '1 day', now() + interval '30 days');

insert into public.courts (name, location, status, source, osm_id, is_private) values
  ('Seeded Court',   'SRID=4326;POINT(-73.9900 40.7000)', 'seeded',   'osm',    1001, false),
  ('Verified Court', 'SRID=4326;POINT(-73.9910 40.7010)', 'verified', 'player', null, false),
  ('Pending Court',  'SRID=4326;POINT(-73.9920 40.7020)', 'pending',  'player', null, false),
  ('Backyard Hoop',  'SRID=4326;POINT(-73.9930 40.7030)', 'seeded',   'osm',    1002, true),
  ('Far Away Court', 'SRID=4326;POINT(-118.2437 34.0522)', 'seeded',  'osm',    1003, false);

-- Player A ------------------------------------------------------------------

set local role authenticated;
set local request.jwt.claims to '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated","is_anonymous":false}';

select lives_ok(
  $$ select public.complete_sign_up('Dre_Hoops', 'mint', '18_plus') $$,
  'A player can finish sign-up'
);

select is(
  (select handle from public.profiles where id = auth.uid()),
  'dre_hoops',
  'Handles are saved in lowercase'
);

select throws_ok(
  $$ insert into public.profiles (id, handle) values (auth.uid(), 'second_me') $$,
  '42501', null, 'Profiles can''t be inserted directly'
);

-- Player B ------------------------------------------------------------------

set local request.jwt.claims to '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated","is_anonymous":false}';

select throws_ok(
  $$ select public.complete_sign_up('dre_hoops', 'ocean', '16_17') $$,
  '23505', null, 'Two players can''t share a handle'
);

select lives_ok(
  $$ select public.complete_sign_up('jaybuckets', 'ocean', '16_17') $$,
  'A second player can finish sign-up'
);

-- Back to player A ----------------------------------------------------------

set local request.jwt.claims to '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated","is_anonymous":false}';

select is((select count(*)::int from public.profiles), 2, 'Players can see every profile');

select results_eq(
  $$ select id from public.profile_private $$,
  $$ values ('11111111-1111-1111-1111-111111111111'::uuid) $$,
  'Players can see only their own private details'
);

select is_empty(
  $$ update public.profiles set handle = 'hijacked'
     where id = '22222222-2222-2222-2222-222222222222' returning id $$,
  'Players can''t edit someone else''s profile'
);

select is_empty(
  $$ update public.profile_private set ghost_mode = true
     where id = '22222222-2222-2222-2222-222222222222' returning id $$,
  'Players can''t edit someone else''s private details'
);

select lives_ok(
  $$ update public.profiles set avatar_style = 'ocean' where id = auth.uid() $$,
  'Players can change their avatar style'
);

select throws_ok(
  $$ update public.profiles set avatar_style = 'gold' where id = auth.uid() $$,
  '42501', null, 'Locked avatar styles can''t be picked'
);

select throws_ok(
  $$ update public.profile_private set phone_verified_at = now() where id = auth.uid() $$,
  '42501', null, 'Players can''t mark their own phone as verified'
);

select throws_ok(
  $$ update public.profile_private set age_band = '18_plus' where id = auth.uid() $$,
  '42501', null, 'Players can''t change their age range'
);

select is(
  (select count(*)::int from public.courts),
  3,
  'Players see seeded and verified public courts only'
);

select results_eq(
  $$ select name from public.courts_nearby(40.7000, -73.9900, 2000) $$,
  $$ values ('Seeded Court'::text), ('Verified Court'::text) $$,
  'Nearby search returns visible courts in range, nearest first'
);

select throws_ok(
  $$ insert into public.courts (name, location, source) values ('My Court', 'SRID=4326;POINT(-73.99 40.70)', 'player') $$,
  '42501', null, 'Players can''t add courts directly'
);

select is((select count(*)::int from public.seasons), 1, 'Players can read seasons');

select throws_ok(
  $$ insert into public.seasons (name, starts_at, ends_at) values ('Free points', now(), now() + interval '1 day') $$,
  '42501', null, 'Players can''t create seasons'
);

-- Anonymous (browse-only) session ------------------------------------------

set local request.jwt.claims to '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated","is_anonymous":true}';

select throws_ok(
  $$ select public.complete_sign_up('lurker', 'night', '18_plus') $$,
  '42501', null, 'Browse-only sessions can''t pick a handle'
);

-- Database owner ------------------------------------------------------------

reset role;

select throws_ok(
  $$ insert into public.seasons (name, starts_at, ends_at)
     values ('Overlap', now(), now() + interval '7 days') $$,
  '23P01', null, 'Seasons can''t overlap'
);

select * from finish();
rollback;
