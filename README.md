# flaky-quarantine demo

A tiny project with one test that is flaky on purpose, to show
[flaky-quarantine](https://github.com/nathaniel-bishop/flaky-quarantine) finding it and quarantining it in GitHub
Actions.

- [`test/cart.test.ts`](test/cart.test.ts) has two tests. One always passes. The other fails 6 tries in 10, whatever
  the code is.
- [`vitest.config.ts`](vitest.config.ts) retries a failed test twice and writes flaky-quarantine's report.
- [`.github/workflows/tests.yml`](.github/workflows/tests.yml) runs the tests through flaky-quarantine, then records
  what they saw.

There is no server and no account. What flaky-quarantine knows is one file,
[`state.json` on the `flaky-tests` branch](../../blob/flaky-tests/state.json), and
[that branch's commits](../../commits/flaky-tests) are its history.

## What to look at

Each run of the [tests workflow](../../actions/workflows/tests.yml) ends one of three ways:

| The flaky test | Before it is quarantined | Once it is quarantined |
| --- | --- | --- |
| passes first time | the job passes | the job passes |
| fails, then passes on a retry | the job passes, and the test is recorded as flaky | the job passes |
| fails all three tries | **the job fails** | **the job passes**, and its summary says which failure was ignored |

A test is quarantined when it is proven flaky: it passed and failed on the same code, on `main`. It stays
quarantined for 14 days after it was last seen to flake, and still runs all that time.

## Runs to look at

All on the same commit, one after the other:

1. [The first run](../../actions/runs/49470072328) failed: the test failed all three tries, and nothing was known
   about it yet. It was recorded as a failure.
2. [The second run](../../actions/runs/49470180265) passed on a retry. The same code had now failed and passed, so
   the test was recorded as flaky, and from then on it is quarantined.
3. [The sixth run](../../actions/runs/49470510466) passed, although the test failed all three tries again. Its
   summary lists the test as "failed, quarantined: ignored".

## Try it

Fork this repository, enable Actions in the fork, and run the tests workflow a few times from the Actions tab.
