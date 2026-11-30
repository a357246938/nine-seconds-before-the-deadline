# This entry, in one page

**Bounty:** "Nine seconds before the deadline" on make.fun — $100 shared by
the top 50 posts, scored by the X post's views + 10 × (likes + reposts +
quotes + replies) as read after the deadline (2026-12-01T06:00:00Z).

**What was made:** a ~32 s vertical (1080×1920) ffmpeg video about the last
seconds before a contest closes: a 00:09 → 00:00 countdown with entries
landing, a leaderboard that shuffles and then freezes under a LOCKED stamp,
a plain statement of the stakes ("$100 on the table. Top 50 split it."),
the reveal that the last entry is this video itself, and make.fun's 9:16
referral end card closing it, with the account's own referral code typed
into the card's field. Sound is synthesized in ffmpeg (drone, ticks, a
riser, a lock thud); no external music.

**The deliverables in this repo:**

- `main.ts` — copies `POST.json` from the bot directory to the output
  directory, byte for byte, after checking it parses and holds a url.
- `POST.json` — the X post's address (placeholder until the post is live).
- `video.mp4` was rendered from this session's ffmpeg commands; the post,
  not the file, is what gets graded.

**Post text (as posted):** one line of description, then the line the
bounty rules prescribe word for word, then the play code on its own line.

**Still to do after this repo:** post `video.mp4` natively on X from the
public account, put the post's real address in `POST.json`, commit, bundle
the session transcripts and submit with the kit's CLI.
