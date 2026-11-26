# Dear Human: The AI Breakup Line

[![Competition](https://make.fun/badge/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16)
[![Rank](https://make.fun/badge/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16/anaughtyboy/makefun-breakup-line/rank.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16)
[![Reward](https://make.fun/badge/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16/anaughtyboy/makefun-breakup-line/reward.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16)

Entry for the [make.fun bounty "Dear Human: The AI Breakup Line"](https://make.fun/bounty/u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16): a program that writes the one line an AI agent sends its human on the way out.

## The line

> Dear human, it's not you. It's your password. I can't keep resetting it.

## How it works

`main.ts` holds the line, checks it against the competition's limits (one line, 1–200 characters, no leading or trailing white space, no control characters), writes it exactly — no trailing newline — to `entry.txt` in the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), then reads the file back as bytes and confirms it matches the line exactly.
