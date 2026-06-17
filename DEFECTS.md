# Seeded defects — Torin bug-fix test harness

Each module below has ONE deliberate bug in an **edge case that the
existing tests do not cover**, so the regression suite is **green on the
unpatched base** (`node --test src/*.test.js` → all pass). This is what
lets the pipeline demonstrate a real `FAIL_TO_PASS` flow:

1. analyze locates the bug → reproduce writes a NEW failing test
2. `establishBaseline` confirms that test **fails on base** (verified oracle)
3. implement (best-of-N) produces candidates
4. **execution-driven selection** picks the candidate whose tests pass
   (the reproduction passes + no regression), critic only breaks ties
5. PR opens

Trigger one defect at a time from the web UI, pasting the **Defect
description** below.

> Tip: run an **Analyze Repository** task first — `loadRepoNavigation`
> will then feed the analyze agent a repo map (better localization).

---

## 1. cart.js — discount is added instead of subtracted
- **Bug**: `applyDiscount(percent)` does `subtotal + discount` instead of `subtotal - discount`.
- **Defect description**:
  > Applying a percentage discount in the shopping cart increases the
  > price instead of reducing it. A 10% discount on a $1000 cart returns
  > $1100 (and the final total is inflated). It should return $900.
- **Expected fix**: `subtotal - discount` in `applyDiscount` (single-file, single-line).
- **Paths covered**: verified FAIL_TO_PASS · regression stays green · execution-driven select · critic advisory · core (non-trivial) risk → HITL gate.

## 2. slugify.js — consecutive separators produce double dashes
- **Bug**: no collapsing of repeated separators / no trim of leading-trailing dashes. `"Hello  World!"` → `"hello--world"`.
- **Defect description**:
  > slugify() produces double hyphens when the input contains consecutive
  > spaces or punctuation — e.g. "Hello  World!" becomes "hello--world"
  > instead of "hello-world". Separators should be collapsed and any
  > leading/trailing hyphen trimmed.
- **Expected fix**: collapse runs + trim hyphens (e.g. `.replace(/-+/g,'-').replace(/^-|-$/g,'')`).
- **Paths covered**: verified FAIL_TO_PASS · single-file scope.

## 3. duration.js — minutes component ignored
- **Bug**: only the `h` group is parsed; minutes are dropped. `"1h30m"` → `60`, `"45m"` → `0`.
- **Defect description**:
  > parseDuration() ignores the minutes part of a duration. "1h30m"
  > returns 60 instead of 90, and "45m" returns 0 instead of 45. It
  > should add the minutes to the total.
- **Expected fix**: also match `(\d+)m` and add it.
- **Paths covered**: verified FAIL_TO_PASS · regression green.

## 4. pagination.js — partial last page dropped
- **Bug**: `totalPages` uses `Math.floor`, so a partial last page is lost. `paginate(21,10)` → `2` (should be `3`).
- **Defect description**:
  > paginate() under-counts pages when the items don't divide evenly.
  > 21 items at pageSize 10 returns totalPages = 2 instead of 3, so the
  > last page of items is unreachable. Should round up.
- **Expected fix**: `Math.ceil(totalItems / pageSize)`.
- **Paths covered**: verified FAIL_TO_PASS.

## 5. stats.js — median wrong for even-length input
- **Bug**: returns the upper-middle element instead of averaging the two middles. `median([1,2,3,4])` → `3` (should be `2.5`).
- **Defect description**:
  > median() returns the wrong value for even-length lists. median([1,2,3,4])
  > returns 3 instead of 2.5 — it should average the two middle values.
- **Expected fix**: average `sorted[mid-1]` and `sorted[mid]` when length is even.
- **Paths covered**: verified FAIL_TO_PASS.

## 6. messages.js — typo in welcome string (trivial)
- **Bug**: `welcome` is `"Wlecome to Codewright!"`.
- **Defect description**:
  > The welcome message has a typo: "Wlecome to Codewright!" should read
  > "Welcome to Codewright!".
- **Expected fix**: correct the spelling (string-only).
- **Paths covered**: **trivial risk class** → exercises the trivial auto-approve gate (when `autoApproveTrivial` is enabled) · string-only change · likely no reproduction oracle → tests the *no-oracle / critic-fallback* branch of selection.

## 7. round.js — `decimals` argument ignored (⭐ regression trap — hardest)
- **Bug**: `roundTo(n, decimals=2)` ignores `decimals` and always rounds to 2 places.
- **The trap**: the obvious fix `Math.round(n * 10**decimals) / 10**decimals` **breaks the 3 existing default-form tests** (`roundTo(1.2345)` → `NaN`) unless the fix keeps `decimals` defaulting to 2. The pipeline must produce a patch that passes BOTH the new reproduction (`roundTo(1.2345, 1) === 1.2`) AND the existing regression (`roundTo(1.2345) === 1.23`).
- **Defect description**:
  > roundTo() ignores its decimals argument and always rounds to 2 decimal
  > places. roundTo(1.2345, 1) returns 1.23 instead of 1.2. It should
  > honor the requested number of decimals while still defaulting to 2.
- **Expected fix**: `Math.round(n * 10 ** decimals) / 10 ** decimals` with `decimals = 2` default kept.
- **Paths covered**: verified FAIL_TO_PASS · **regression PASS_TO_PASS gate rejecting a plausible-but-regressing patch** · best-of-N must find a candidate that satisfies both · execution-driven selection over critic. This is the scenario that most directly stresses the execution-driven verification.

---

## Path coverage matrix

| Pipeline / verdict path | Covered by |
|---|---|
| Verified FAIL_TO_PASS (oracle fails on base, passes on fix) | #1–#5 |
| Regression PASS_TO_PASS stays green | all |
| Execution-driven selection (tests beat critic) | #1–#5 |
| Critic advisory / tiebreak only | all |
| Trivial auto-approve gate | #6 |
| No-oracle → critic fallback (`hasExecutableSignal=false`) | #6 (string typo usually has no runnable oracle) |
| Single-file scope | #2 #3 #4 #5 |
| Multi-method / class fix | #1 |

## Paths NOT coverable in this repo (need separate setup)
- **No test infra at all** (`detectTestRunner` finds nothing → full critic fallback): this repo has `node --test`. Use a repo with no test script to exercise it.
- **Build/typecheck gate** (`runBuildIfPossible`): only fires when a `tsconfig.json` / `Cargo.toml` / `go.mod` is present. This is a plain-JS repo. Add a TS project to exercise the build gate.
- **Fake-oracle rejection** (oracle passes on base → `oracleVerified` null): depends on the reproduce agent writing a bad test; can't be deterministically seeded, but `establishBaseline` will catch it if it happens.
