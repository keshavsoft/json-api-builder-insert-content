# V3 — Create Folders with the shared Input package

This test verifies that **json-api-builder-create-folders** consumes the
versioned `json-api-builder-input` package instead of maintaining a separate
copy of the input files.

## What it tests

1. Imports V1 from `json-api-builder-input`.
2. Reads `tree.json` through the package's exported `treeConfigPath`.
3. Passes the parsed tree to the existing `createFolders` entry point.
4. Verifies that `api/`, `api/v1/`, and `api/v1/clinics/` are created.
5. Removes the temporary output after the test.

No files under `src/` are changed. The test uses the existing `src/index.js`
entry point, which currently exports V2.

## Expected workspace layout

Keep the two repositories as siblings:

```text
api-builder/
├── json-api-builder-create-folders/
└── json-api-builder-input/
```

The create-folders `package.json` includes this development dependency:

```json
"json-api-builder-input": "file:../json-api-builder-input"
```

## Install and run

From `json-api-builder-create-folders`:

```bash
npm install
node --test test/v3/index.test.js
```

Or run the repository test script:

```bash
npm test
```

## Expected result

The test passes when the input package exposes its V1 tree correctly and the
existing create-folders implementation generates the expected directories.

## Scope and next step

This is the first integration test and covers **create-folders only**. It does
not test file creation, content insertion, route alteration, app generation,
endpoints, validation, or full orchestration.

Once this test passes in your workspace, the next test can cover
`json-api-builder-create-files` using the same input package.

## References

- Input package: sibling repository `json-api-builder-input`
- Create-folders repository:
  https://github.com/keshavsoft/json-api-builder-create-folders
