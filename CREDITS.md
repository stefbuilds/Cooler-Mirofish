# Credits

## MiroFish Engine

Deliberate is built on top of the original MiroFish engine.

- The MiroFish engine remains the underlying simulation runtime.
- The MiroFish engine is preserved as an untouched black box in this repository.
- The MiroFish engine remains licensed under `AGPL-3.0`.

Deliberate-specific behavior must be implemented in separate wrapper layers:

`[Deliberate Frontend] -> [Deliberate Backend / API Layer] -> [MiroFish engine, untouched]`

That means Deliberate features such as juror persona libraries, jurisdiction tuning, verdict reporting, bench view workflows, and legal-product UX should live outside the original engine internals.

See the repository [LICENSE](./LICENSE) file for the preserved AGPL notice.
