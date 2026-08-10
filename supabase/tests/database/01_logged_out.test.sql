-- Logged-out requests (the anon role) can't read or write anything.
begin;
select plan(10);

set local role anon;
set local request.jwt.claims to '{"role":"anon"}';

select throws_ok('select * from public.profiles', '42501', null, 'Logged out: can''t read profiles');
select throws_ok('select * from public.profile_private', '42501', null, 'Logged out: can''t read private details');
select throws_ok('select * from public.seasons', '42501', null, 'Logged out: can''t read seasons');
select throws_ok('select * from public.courts', '42501', null, 'Logged out: can''t read courts');

select throws_ok(
  $$ insert into public.profiles (id, handle) values (gen_random_uuid(), 'sneaky') $$,
  '42501', null, 'Logged out: can''t create a profile'
);
select throws_ok(
  $$ insert into public.courts (name, location, source) values ('Fake Court', 'POINT(-73.99 40.70)', 'player') $$,
  '42501', null, 'Logged out: can''t add a court'
);
select throws_ok(
  $$ update public.profiles set handle = 'taken_over' $$,
  '42501', null, 'Logged out: can''t edit profiles'
);
select throws_ok(
  $$ delete from public.courts $$,
  '42501', null, 'Logged out: can''t delete courts'
);
select throws_ok(
  $$ select public.complete_sign_up('sneaky', 'mint', '18_plus') $$,
  '42501', null, 'Logged out: can''t finish sign-up'
);
select throws_ok(
  $$ select * from public.courts_nearby(40.70, -73.99) $$,
  '42501', null, 'Logged out: can''t search for courts'
);

select * from finish();
rollback;
