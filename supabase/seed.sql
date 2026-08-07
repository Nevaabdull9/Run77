-- Sample data for local development. Loaded by `npm run db:reset`.
-- Never run against staging or production. Names and places are made up.

-- A season that is always running when you reset, so ranked screens have data.
insert into public.seasons (name, starts_at, ends_at)
values (
  'Local season',
  date_trunc('month', now()),
  date_trunc('month', now()) + interval '3 months'
);

-- Sample courts around one neighborhood, covering every status the app handles.
insert into public.courts
  (name, location, boundary_radius_m, is_indoor, has_lights, hoop_count, is_private, status, source, osm_id)
values
  ('Harbor Park Courts',   'SRID=4326;POINT(-73.9997 40.6936)', 60, false, true,  4, false, 'seeded',   'osm',    900000001),
  ('Hillside Rec Center',  'SRID=4326;POINT(-73.9850 40.6890)', 40, true,  true,  2, false, 'seeded',   'osm',    900000002),
  ('Maple Street Blacktop', 'SRID=4326;POINT(-73.9790 40.6810)', 50, false, false, 2, false, 'verified', 'player', null),
  ('Elm Playground',       'SRID=4326;POINT(-73.9920 40.6750)', 50, false, false, 1, false, 'pending',  'player', null),
  ('Backyard Hoop',        'SRID=4326;POINT(-73.9880 40.6840)', 20, false, false, 1, true,  'seeded',   'osm',    900000003),
  ('Old School Gym',       'SRID=4326;POINT(-73.9700 40.6900)', 40, true,  true,  2, false, 'hidden',   'osm',    900000004);
