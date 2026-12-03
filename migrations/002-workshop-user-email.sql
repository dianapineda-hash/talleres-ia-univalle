ALTER TABLE workshop_users
  ADD COLUMN IF NOT EXISTS email text
  CHECK (
    email IS NULL OR (
      email = lower(btrim(email))
      AND char_length(email) <= 254
      AND email ~ '^[^[:space:]@<>]+@[^[:space:]@<>]+\.[^[:space:]@<>]+$'
    )
  );
