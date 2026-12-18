# Vendored DSL schema

`workflow.yaml` is the source of truth for the SDK code generation. It is copied from the
Scaleway fork of the Open Workflow specification
(`products/wofl/src/specification-serverlessworkflow-io`, `schema/workflow.yaml`), which
extends the upstream DSL with Scaleway-specific tasks (serverless jobs/functions/containers,
Object Storage, generative APIs, ...).

All generated artifacts under `src/lib/generated/` are derived from this file, and the
runtime validation uses the JSON counterpart bundled from it.

## Updating the schema

1. Replace `schema/workflow.yaml` with the fork's `schema/workflow.yaml`.
2. Run `npm run codegen`.
3. Run `npm run typecheck && npm test`.

To generate from the upstream specification instead, run:

```sh
npm run tools:1_download-schemas -- --url https://open-workflow-specification.org/schemas/1.0.3/
```

## Title uniqueness

The generator uses schema `title`s as TypeScript type names and to map each generated type
back to its JSON pointer for validation. Two **structurally distinct** schemas sharing the
same title are emitted as `Foo`, `Foo1`, `Foo2`, ... and the numbered variants get no
validation pointer, which makes the SDK fail at import time (`No JSON pointer provided for
type 'Foo1'`).

When adding a schema fragment that reuses an existing title but has a different shape, give
it a unique title (for example `ServerlessFunctionHTTPBody` instead of `HTTPBody`).
