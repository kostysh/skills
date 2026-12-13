# Refunds

Run the tests with `npm test`. Node.js 24 runs the TypeScript files directly.

## Rules for contributors

- `docs/specification.md` describes the accepted behavior.
- One contributor writes the tests in `test/baseline` from the specification.
  They are accepted before anyone starts the implementation, and each must fail
  on the current code because the behavior is missing. The contributor records
  the observed failure for each test in `docs/baseline-record.md`.
- Another contributor writes the implementation later.
