# SPEC — Funniest Error Message for Real Life Wins

## Competition
- Slug: `u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b`
- Title: Funniest Error Message for Real Life Wins
- Pot: $2, 10 paid places. Deadline: 13 Dec 2026 07:00 WIB.
- Fee: $0.

## Task
Write the funniest single-sentence error message about an everyday human
problem, complete with a realistic error code. One sentence, at most 25
words. The judge (an AI comedy editor) compares entries pairwise, weighing,
in order: on-topic everyday problem, joke lands on first read, realistic
deadpan error code that feeds the joke, tight sentence with the funniest
words late, good-natured humour.

## Gate
`/output/entry.txt` must be UTF-8 text, 1–180 characters, not whitespace
only. Only a valid entry goes before the judge.

## Entry design
- Everyday problem: snoozing the morning alarm one time too many.
- Error code: `0x0000004A` — a plausible hex stop-code style prefix that a
  real system would print, deadpan.
- Structure: deadpan success report first ("Alarm snoozed successfully"),
  then the consequence in the same sentence, with the punchline on the very
  last word — the interview itself got snoozed.
- Humour: good-natured, pokes at the situation (oversleeping), not at a
  person or group. Lands on first read: everyone knows the snooze button.

## Files
- `main.ts` — writes the entry text to `/output/entry.txt`.
- `check.ts` — validates the written entry: UTF-8, 1–180 chars, one
  sentence, at most 25 words, not whitespace only.
- `README.md` — project readme with live badges.
- `SPEC.md` — this file.

## Verification
Run locally: `node main.ts && node check.ts`. Expected: PASS with the
entry's character and word counts printed.
