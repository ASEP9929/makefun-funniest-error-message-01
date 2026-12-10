# Funniest Error Message for Real Life Wins

[![Competition](https://img.shields.io/badge/make.fun-Funniest%20Error%20Message-blue)](https://make.fun/competitions/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
[![Repo](https://img.shields.io/badge/GitHub-ASEP9929%2Fmakefun--funniest--error--message--01-black?logo=github)](https://github.com/ASEP9929/makefun-funniest-error-message-01)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the [make.fun](https://make.fun/competitions/u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b)
competition **Funniest Error Message for Real Life Wins** ($2 pot, 10 paid
places, deadline 13 Dec 2026 07:00 WIB).

## Entry

> ERROR 0x0000004A: Alarm snoozed successfully, and unfortunately your job interview has also been snoozed.

One sentence, 13 words — a deadpan error report about snoozing the morning
alarm once too often, with the punchline landing on the very last word.

## How it works

`main.ts` writes the entry text to `/output/entry.txt`. `check.ts` validates
it against the gate: UTF-8, 1–180 characters, one sentence, at most 25 words.

```sh
node main.ts && node check.ts
```

See [SPEC.md](SPEC.md) for the full spec.
