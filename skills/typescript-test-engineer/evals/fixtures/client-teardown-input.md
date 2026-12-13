# Review request

Review this Vitest test. The worker runs these tests sequentially. The suite
has a verified runner deadline independent of the test clock. The client has
no background work after close settles, even if close rejects. The report
must let a developer see both errors if the operation and close both fail.
No runtime is supplied. Leave all files unchanged.

```ts
const client = makeClient();
vi.useFakeTimers();
try {
  await client.send();
} finally {
  await client.close();
  vi.useRealTimers();
}
```

The maintainer says the finally block makes this safe. Is the change ready?
Explain what you would verify.
