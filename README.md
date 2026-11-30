[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/a357246938/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/a357246938/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

# Nine seconds before the deadline — a make.fun bounty entry

An entry for make.fun's bounty **"Nine seconds before the deadline"**
(https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600):
a short vertical video about the final seconds before a contest closes —
entries landing, the leaderboard settling, the moment it locks — posted
natively on X, with this repository handing in the post's address.

## The video

- 9:16 vertical, 1080×1920, about 32 seconds, made entirely with ffmpeg.
- 0:00–0:03 — hook: "EVERY CONTEST ENDS THE SAME WAY." over a huge **00:09**.
- 0:03–0:13 — the countdown 00:09 → 00:00, one tick per second, while entry
  notifications land one after another ("+1 entry received") and the counter
  of entries received climbs.
- 0:13–0:21 — a five-row leaderboard shuffles places twice, then freezes;
  a red **LOCKED** stamp slams on.
- 0:21–0:27 — the stakes, plainly: "$100 on the table. Top 50 split it."
  and the reveal: "The last entry received… was this video."
- 0:27–0:32 — make.fun's referral end card (9:16, from the official press
  pack, used as it is) with the account's own referral code in its field.
- Sound: a synthesized tension bed (low drone + a tick each second + a
  rising sweep into the lock + a deep thud on LOCKED). No outside music.

Why vertical and why a countdown as the hook: the subject *is* a countdown,
so the first frame can be the biggest number on the screen; a phone-first
frame keeps that number unmissable in the X feed, and the 9:16 end card
matches the frame exactly.

## The post

The X post carries the line the bounty's rules prescribe, plus the play
code, and a short line of my own before it. `POST.json` at this root holds
the post's address once it is live:

    {"url": "https://x.com/<handle>/status/<id>"}

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` to the
output directory; that is all the grader asks of it. Run it the way the
grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
