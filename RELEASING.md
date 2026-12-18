# Release Checklist

Releases are GitHub Releases only. Nothing is published to the public npm registry: the release workflow builds the package and attaches the npm tarball to the GitHub release, where it can be installed by URL.

1. Verify the workspace is clean and set the target version in `package.json`.
2. Run `npm install --package-lock-only` if the version or dependencies changed.
3. Run `npm run lint`.
4. Run `npm run test`.
5. Run `npm run validate:package`.
6. Run `npm run codegen:check` if generator or schema inputs changed.
7. Review the packed `dist/package.json` and confirm the documented `import`, `require`, `browser`, and `types` entrypoints are correct.
8. Commit and merge the version bump.
9. Create and push the tag using the exact format `v<package.json.version>`:
   ```sh
   git tag v0.1.0
   git push origin v0.1.0
   ```
10. The `GitHub release` workflow verifies that the tag matches the package version, runs the checks, packs and validates the tarball from `dist/`, then creates the GitHub release with the `*.tgz` and `SHA256SUMS` assets.
11. Update release notes with any consumer-facing packaging, runtime, or migration details, especially browser ESM and UMD guidance.

Consumers install the release tarball with:

```sh
npm install https://github.com/scaleway/data-orchestrator-sdk-typescript/releases/download/v0.1.0/scaleway-data-orchestrator-sdk-typescript-0.1.0.tgz
```

To retry a failed release, delete the draft/failed GitHub release if one was created, fix the issue, and re-run the workflow from the Actions tab (`workflow_dispatch`) with the same tag.
