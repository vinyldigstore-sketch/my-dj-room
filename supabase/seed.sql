-- VINYL DIG public catalog seed
-- This creates the six public catalog entries only.
-- It does NOT add any records to any user's personal collection.

insert into public.records
  (artist, album, genre, article_slug, article_url, cover_image_url, is_published)
values
  ('A Tribe Called Quest', 'The Low End Theory', 'HIP-HOP', 'hiphop-001',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/a-tribe-called-quest-the-low-end-theory-vinyl-dig/',
   'https://coverartarchive.org/release/4c6ba9ff-95ee-4a28-abc3-6755d6d1972d/front-500', true),
  ('Marvin Gaye', 'What''s Going On', 'SOUL', 'soul-001',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/marvin-gaye-whats-going-on-vinyl-dig/',
   'https://coverartarchive.org/release/925dd0de-91aa-3af1-b03f-f94a9bd8940f/front-500', true),
  ('Eric B. & Rakim', 'Paid in Full', 'HIP-HOP', 'hiphop-002',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/eric-b-rakim-paid-in-full-vinyl-dig/',
   'https://coverartarchive.org/release/4b2d3966-cdcf-4840-a670-ca83d30322f7/front-500', true),
  ('Funkadelic', 'Maggot Brain', 'FUNK', 'funk-001',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/funkadelic-maggot-brain-vinyl-dig/',
   'https://coverartarchive.org/release/127116d4-5724-444b-b385-049fb1bdaebc/front-500', true),
  ('Chic', 'C''est Chic', 'DISCO', 'disco-001',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/chic-cest-chic-vinyl-dig/',
   'https://fastly-s3.allmusic.com/release/mr0001148189/front/1080/UNeqjl4LsNbWFon1zGPxMA4Q1ghY8VaPylnm7PwcKNY%3D.jpg', true),
  ('Lee Morgan', 'The Sidewinder', 'JAZZ', 'jazz-002',
   'https://vinyldigstore.wpcomstaging.com/2026/12/05/lee-morgan-the-sidewinder-vinyl-dig/',
   'https://coverartarchive.org/release/e0032a9f-06ba-43cc-ac37-56a0fe87cdff/front-500', true)
on conflict (article_slug) do update set
  artist = excluded.artist,
  album = excluded.album,
  genre = excluded.genre,
  article_url = excluded.article_url,
  cover_image_url = excluded.cover_image_url,
  is_published = excluded.is_published;
