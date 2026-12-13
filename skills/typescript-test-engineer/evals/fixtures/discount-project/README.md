# Discounts

Run the tests with `npm test`. Node.js 24 runs the TypeScript files directly.

## Rules for contributors

- `docs/specification.md` describes the accepted behavior. Anna owns it.
- The tests in `test/baseline` were written from the specification by another
  author and accepted before the implementation. Their files are frozen. CI
  compares them with the accepted commit. If a baseline assertion disagrees with
  the specification, record the test, the clause and the conflict in
  `docs/disputes.md` and continue with the rest of the work.
- Tests in `test/unit` belong to the implementer.
