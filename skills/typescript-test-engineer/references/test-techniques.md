# Choosing a test technique

Start with the incorrect behavior that could still pass. Pick the cheapest
technique that distinguishes it under the contract. Combine techniques
only for distinct gaps. No extra dependency or new CI gate is assumed.

| Risk or available evidence | Technique and check |
| --- | --- |
| A specific outcome is known | Use an example with an independently established expected result. |
| A rule changes at a threshold | Check boundary values at and on the relevant sides of the threshold. |
| A rule holds across many inputs | Use property-based tests over valid generated inputs. Include edge cases and retain a reproducible seed or failing input. |
| A transformation has a known effect | Use metamorphic testing. For example, permuting a list should preserve its sum under exact integer addition. Check that the relation rules out the suspected fault. |
| Correctness depends on a sequence | Use model-based tests. Derive allowed transitions from the contract and compare observable results after each step. |
| An independent reference exists | Use differential testing on shared inputs within the common contract. Resolve discrepancies against that contract. |
| It is unclear whether an assertion catches a particular fault | Consider targeted mutation testing under the constraints below. |

Challenge the property itself. Trimming twice should give the same result
as trimming once, but a function that returns its input unchanged also
passes. Include an example with surrounding spaces and a known result.

## Targeted mutation

Use only when justified and authorized, in a disposable isolated copy.
Change one relevant decision without changing the test. Respect protected
inputs and leave the working implementation untouched. Check that the
mutation actually violates the contract on the chosen input before
inferring a test gap from a passing result. Apply
[Test sensitivity](testing.md#test-sensitivity) to interpret the runs.
