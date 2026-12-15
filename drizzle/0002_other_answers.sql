-- Keep original votes intact; accept a fourth (Other) answer and private explanation.
CREATE TABLE votes_v2 (poll TEXT NOT NULL, voter TEXT NOT NULL, choice INTEGER NOT NULL CHECK(choice BETWEEN 0 AND 3), country TEXT, region TEXT, other_text TEXT CHECK(other_text IS NULL OR length(other_text)<=240), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(poll,voter));
CREATE INDEX votes_v2_poll_choice ON votes_v2(poll,choice);
