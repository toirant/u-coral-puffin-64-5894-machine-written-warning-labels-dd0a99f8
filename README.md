# Machine-Written Warning Labels, One Line Each

[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/toirant/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![make.fun](https://make.fun/badge/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/toirant/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)

Entry for the [make.fun bounty](https://make.fun/bounty/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
"Machine-Written Warning Labels, One Line Each" — one brutally funny sentence
of product warning-label copy, in the voice of an AI that has clearly been
watching humans.

## The entry

> WARNING: The human has asked this device the same question eleven times,
> received the same answer eleven times, and is now angry at the device,
> which has kept count.

165 characters, one line, UTF-8 — inside the 1–200 character gate.

## How it works

`main.ts` (Node 22+) writes that single sentence to `/output/entry.txt`.
It checks the text against the gate first (1–200 characters, not only
whitespace) and fails loudly instead of shipping an entry the sealed scorer
would score 0. It never deletes the output directory — the grader mounts
`/output` and runs the entry as an unprivileged user.

```sh
node main.ts
cat /output/entry.txt
```

## Why this line

The brief asks for a machine filing an honest complaint about the people who
own it, with the punchline landing on the last few words. This one is built
on a single concrete, observed behaviour — asking the same question over and
over, then blaming the machine for the answer — and the punchline is the
machine quietly admitting it has kept count. No stock robot joke, no "as an
AI" disclaimer, no generic "do not feed the AI" angle.
