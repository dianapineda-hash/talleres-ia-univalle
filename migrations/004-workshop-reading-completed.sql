ALTER TABLE workshop_reading
  ADD COLUMN IF NOT EXISTS completed boolean NOT NULL DEFAULT false;

ALTER TABLE workshop_reading
  ADD COLUMN IF NOT EXISTS completion_source text
  CHECK (
    completion_source IS NULL OR (
      completed AND completion_source IN ('end_of_section', 'admin_confirmation')
    )
  );
