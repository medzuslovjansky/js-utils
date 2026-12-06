# Changelog

## 0.2.0

The `Mood` type changes, so this is a breaking minor for 0.x.

### Fixes

- `Mood` has `Cnd`, the UD value for the conditional, instead of `Cond`, which is not a UD value. Code that spelled the old value must change it (#116)
