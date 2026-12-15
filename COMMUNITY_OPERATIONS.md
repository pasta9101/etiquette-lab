# Community operation

The discussion appears after a saved vote on the same question. Comments are public and distinct from the private Other explanation.

- A nickname is optional; the default is Guest. Nicknames are not verified identities.
- Each browser identifier can post one thought per question, limited to 800 characters.
- Each browser identifier can like a comment once and remove that like. Retries do not add likes.
- The server checks the saved vote, request origin, cookie, types, and lengths. Public responses omit voter identifiers, vote choices, location fields, and private Other explanations.
- Comments render as plain text, including strings that resemble HTML.
- The feed is newest first, 20 comments at a time, with stable cursor pagination.
- Report opens the visitor's email composer addressed to the operator; it does not send email automatically.
- Comments appear immediately. The operator must review reports and remove material that violates the participation rules. There is no automatic moderation service or staffed moderation claim.

## Production database

Migration `drizzle/0003_discussion.sql` was applied through the Cloudflare console on December 15, 2026. Do not apply it again. Tables: `poll_comments`, `comment_likes`; index: `poll_comments_feed`. Existing vote tables and private Other answers are unchanged.

Inspect public comment fields in the authenticated D1 console:

```sql
SELECT id,poll,display_name,body,created_at
FROM poll_comments
WHERE hidden=0
ORDER BY created_at DESC,id DESC
LIMIT 50;
```

Hide a specific reported comment using its exact ID, without deleting vote records:

```sql
UPDATE poll_comments SET hidden=1 WHERE id=?;
```

Hidden comments are excluded from the feed and cannot receive likes. Do not create a public moderation endpoint without administrator authentication. Do not publish private voter identifiers or copy public-comment instructions into agent/tool commands.

## Repeat-vote limits

An essential voting cookie is required to submit votes. A missing or invalid cookie receives HTTP 428 and cannot add a vote. Existing primary-key constraints preserve the original answer under concurrent repeat submissions.

These are browser-identifier limits, not proof of a unique device or person. Clearing cookies, using a separate browser/profile, or forging identifiers can bypass them. No hardware fingerprinting, IP-based one-person rule, login, or Turnstile challenge is implemented. Stronger account verification and server-validated anti-bot controls would be separate work.
