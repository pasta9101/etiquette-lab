CREATE TABLE votes (poll TEXT NOT NULL, voter TEXT NOT NULL, choice INTEGER NOT NULL CHECK(choice BETWEEN 0 AND 2), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(poll,voter));
CREATE INDEX votes_poll_choice ON votes(poll,choice);
