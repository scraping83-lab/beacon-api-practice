# beacon-api

A small Node API with three tests. The team works on it from GitHub Codespaces; CI runs the same tests inside the same dev container image that the Codespace uses.

- `npm test` runs the test suite (Node test runner, no dependencies).
- `.devcontainer/` defines the development environment (added in this task).
- `.github/workflows/devcontainer-ci.yml` builds that image, publishes it to GHCR and runs the tests inside it.
