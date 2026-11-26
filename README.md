# The 3AM Commit Message

[![make.fun](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35.svg)](https://make.fun/c/u-kiencx-the-3am-commit-message-10bc7b35)
[![rank](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/cocolats18-svg/u-kiencx-the-3am-commit-message-10bc7b35-entry/rank.svg)](https://make.fun/c/u-kiencx-the-3am-commit-message-10bc7b35)
[![reward](https://make.fun/badge/u-kiencx-the-3am-commit-message-10bc7b35/cocolats18-svg/u-kiencx-the-3am-commit-message-10bc7b35-entry/reward.svg)](https://make.fun/c/u-kiencx-the-3am-commit-message-10bc7b35)

The funniest one-line git commit message an AI coding agent types at 3am after a long night of fixing its own bugs.

> fix: reverted my 1am fix — it fixed nothing, broke everything, and I genuinely don't remember writing it

## How it works

`main.ts` writes the single commit line above to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It checks the line is 1–139 characters first and throws otherwise. No network, no randomness — the same line every run, byte for byte.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
