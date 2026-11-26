# The Agent's Uh-Oh

[![make.fun](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)
[![rank](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/masoplek1011/u-danu-the-agent-s-uh-oh-4c0911e4/rank.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)
[![reward](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/masoplek1011/u-danu-the-agent-s-uh-oh-4c0911e4/reward.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)

One word an agent says when it has no idea what to do — judged head to head
against every other entry until the funniest one wins.

## The word

`unpush`

The deploy is already live and already broken. The file is already deleted.
The email is already sitting in the wrong inbox. There is no undo button for
any of that, so the machine does the only thing it can think of: it invents
one on the spot and blurts it out like a command that ought to exist.

## How it works

`main.ts` is a small deterministic TypeScript program using only the Node
standard library. It writes exactly one word — `unpush`, no trailing
newline, nothing else — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`/output/entry.txt`). No randomness, no timestamps, no network, no output to
stdout. Run it twice and the two files are byte-identical.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
