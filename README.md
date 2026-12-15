# flaky-quarantine demo

A tiny project with two tests that are flaky on purpose, one in Vitest and one in Playwright, to show
[flaky-quarantine](https://github.com/nathaniel-bishop/flaky-quarantine) finding them and quarantining them in GitHub
Actions.

- **Vitest:** [`test/cart.test.ts`](test/cart.test.ts) has two tests. One always passes. The other fails 6 tries in
  10, whatever the code is. [`vitest.config.ts`](vitest.config.ts) retries a failed test twice and writes
  flaky-quarantine's report.
- **Playwright:** [`e2e/checkout.spec.ts`](e2e/checkout.spec.ts) has two tests in a real browser. One always passes.
  The other waits one second for a page that is slow 6 times in 10. [`playwright.config.ts`](playwright.config.ts)
  retries a failed test twice and writes Playwright's own JUnit report, which is what flaky-quarantine reads.
- [`.github/workflows/tests.yml`](.github/workflows/tests.yml) runs each set of tests through flaky-quarantine in a
  job of its own, then records what they saw.

There is no server and no account. What flaky-quarantine knows is one file,
[`state.json` on the `flaky-tests` branch](../../blob/flaky-tests/state.json), and
[that branch's commits](../../commits/flaky-tests) are its history.

## What to look at

In each run of the [tests workflow](../../actions/workflows/tests.yml), each of the two jobs ends one of three ways:

| Its flaky test | Before it is quarantined | Once it is quarantined |
| --- | --- | --- |
| passes first time | the job passes | the job passes |
| fails, then passes on a retry | the job passes, and the test is recorded as flaky | the job passes |
| fails all three tries | **the job fails** | **the job passes**, and its summary says which failure was ignored |

A test is quarantined when it is proven flaky: it passed and failed on the same code, on `main`. It stays
quarantined for 14 days after it was last seen to flake, and still runs all that time.

## Runs to look at

### Vitest

All on the same commit, one after the other:

1. [The first run](../../actions/runs/49470072328) failed: the test failed all three tries, and nothing was known
   about it yet. It was recorded as a failure.
2. [The second run](../../actions/runs/49470180265) passed on a retry. The same code had now failed and passed, so
   the test was recorded as flaky, and from then on it is quarantined.
3. [The sixth run](../../actions/runs/49470510466) passed, although the test failed all three tries again. Its
   summary lists the test as "failed, quarantined: ignored".

### Playwright

This test was found flaky on a pull request, before it was on `main`:

1. [The pull request's run](../../actions/runs/49653337482) passed on a retry, so the test was recorded as flaky. One
   flake on a pull request's branch does not quarantine a test: the branch's own change could be the cause.
2. [The first run on `main`](../../actions/runs/49653670799) after the merge failed: the test failed all three tries
   and was not quarantined yet. But this run was of the same code as the pull request's, file for file, so its record
   step counted the flake as `main`'s, and from then on the test is quarantined.
3. [A later run](../../actions/runs/49655293922) passed, although the test failed all three tries again. Its summary
   lists the test as "failed, quarantined: ignored".

## Try it

Fork this repository, enable Actions in the fork, and run the tests workflow a few times from the Actions tab.
