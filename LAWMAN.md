---
contract_version: 4
---

# Constitution of Akurganow/array-functions

## Read first

- README.md
- CONTRIBUTING.md

## Departments

- logic: judged by README.md
- security: judged by SECURITY.md
- tests: judged by CONTRIBUTING.md

## Fence

- Lint (`npx biome ci --error-on-warnings .`, Biome) and the type check (`npm run typecheck`, `tsc --noEmit`) run on every push to main and every pull request: .github/workflows/ci.yml
- Unit and type tests with coverage (`npm run test:coverage`, Vitest, 100 % thresholds in vitest.config.ts) run on Node.js 22, 24 and 26 on Linux, macOS and Windows: .github/workflows/ci.yml
- The same test files run on Bun 1.3.x and 1.4.x (`bun test`) on the same three systems: .github/workflows/ci.yml
- The build (`npm run build`), the package checks (`npm run check:package`, publint and Are the types wrong?) and the smoke test on Node.js and the newest Bun (`npm run smoke`) run on every push to main and every pull request: .github/workflows/ci.yml
- The fence does not run the release and publish workflows on a pull request. A break in .github/workflows/release.yml or .github/workflows/publish.yml passes it.

## Regression proof

- npm run check
- npm run smoke:node

## Not judged

- package-lock.json
- CHANGELOG.md

## Execution

- Run code only in a copy under the run directory. Never run it in the clone.
- The tree expects the Node.js version named in .node-version.
- The tree expects npm, as package-lock.json shows. Install with `npm ci`, as .github/workflows/ci.yml does.
- Bun is optional. Only `npm run test:bun` and `npm run smoke` need it.

## Executor loads

none

## Labels

- `needs-human` (owner attention): Lawman cannot decide this issue alone. A person decides on it.
- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements or additions to documentation
- `dependencies`: Pull requests that update a dependency file

## Licenses

reaches copies
use non-commercial
sources none
