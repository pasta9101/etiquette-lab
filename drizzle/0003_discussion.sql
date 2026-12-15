-- Additive community tables. Existing votes and private Other answers are unchanged.
CREATE TABLE poll_comments (
 id TEXT PRIMARY KEY,
 poll TEXT NOT NULL,
 voter TEXT NOT NULL,
 display_name TEXT NOT NULL DEFAULT 'Guest' CHECK(length(display_name) BETWEEN 1 AND 30),
 body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 800),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 hidden INTEGER NOT NULL DEFAULT 0 CHECK(hidden IN (0,1)),
 UNIQUE(poll,voter)
);
CREATE INDEX poll_comments_feed ON poll_comments(poll,hidden,created_at DESC,id DESC);
CREATE TABLE comment_likes (
 comment_id TEXT NOT NULL REFERENCES poll_comments(id),
 voter TEXT NOT NULL,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 PRIMARY KEY(comment_id,voter)
);

