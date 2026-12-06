# Changelog

## 0.2.0

Depends on `@interslavic/conllu` ^0.2.0, whose `Mood` type changed, so this is a minor for 0.x.

### Features

- `byti` has its six conditional forms: `byh`, `bys`, `by`, `byhmo`, `byste`, `by`, with `Mood=Cnd`. Before, `inflect` returned none although the grammar gives this paradigm (#116)

## 0.1.3

No changes of its own: now depends on `@interslavic/translit` ^0.2.0, which `^0.1.0` did not accept.
