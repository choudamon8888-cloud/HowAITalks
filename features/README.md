# Features

This folder holds a short **context brief** for each planned or in-progress
feature — one folder per feature, each with its own `README.md`.

The point: before any code is written, the *why*, the *scope*, and the *open
questions* are captured here, so the work is revertible and anyone (you, Claude,
or a future helper) can pick it up.

For how to request a new feature and how the branch → commit → push → revert
workflow works, see [`../docs/CONTRIBUTING_FEATURES.md`](../docs/CONTRIBUTING_FEATURES.md).

## Index

| Feature | Status | Brief |
|---------|--------|-------|
| False Information tab | ✅ Shipped | [`false-information/`](false-information/README.md) |
| Ethics tab | 📋 Planned | [`ethics-tab/`](ethics-tab/README.md) |
| Gamification — shared-engine modules | 📋 Planned | [`gamification-modules/`](gamification-modules/README.md) |

Status key: 📋 Planned · 🚧 In progress · ✅ Shipped

## How to add a feature brief

1. Copy an existing feature folder, e.g. `cp -R ethics-tab my-new-feature`.
2. Rewrite its `README.md` for your feature (keep the same headings).
3. Add a row to the Index table above.
4. Commit it on a branch as its own commit.
