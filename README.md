# codewright-test-repo

A small JS (ESM, `node --test`) library used as a **bug-fix test harness**
for Torin. Each module has one deliberate bug seeded in an edge case that
the existing tests don't cover, so the suite is green on the unpatched base.

## Run tests

```bash
node --test src/*.test.js
```

## Modules

| Module | Purpose | Seeded bug |
|---|---|---|
| `src/cart.js` | shopping cart total | discount added instead of subtracted |
| `src/slugify.js` | URL slug | double dashes on consecutive separators |
| `src/duration.js` | `"1h30m"` → minutes | minutes component ignored |
| `src/pagination.js` | page metadata | partial last page dropped (`floor` vs `ceil`) |
| `src/stats.js` | `median` | wrong for even-length input |
| `src/messages.js` | UI strings | typo in welcome (trivial) |

## Triggering fixes

See **[DEFECTS.md](./DEFECTS.md)** for each bug's defect description (paste
into the Torin web trigger), the pipeline path it exercises, and the
expected fix.
