-- Optional, self-reported country/region. Existing votes remain unmodified.
ALTER TABLE votes ADD COLUMN country TEXT;
ALTER TABLE votes ADD COLUMN region TEXT;
