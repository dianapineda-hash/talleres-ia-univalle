CREATE TABLE IF NOT EXISTS workshop_reading (
  user_id uuid NOT NULL REFERENCES workshop_users(id),
  course integer NOT NULL CHECK (course IN (1, 2)),
  unit integer NOT NULL CHECK (unit BETWEEN 1 AND 7 AND unit <> 4),
  PRIMARY KEY (user_id, course, unit)
);
