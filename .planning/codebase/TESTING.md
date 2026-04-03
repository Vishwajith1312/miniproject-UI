# Testing

## Framework

None. No testing framework is installed or configured.

## Test Files

None. Zero test files exist in either project.

## CI/CD

None. No CI/CD configuration files (`.github/workflows/`, `.gitlab-ci.yml`, `Jenkinsfile`, etc.).

## Coverage

Not applicable — no tests exist.

## Linting

- `eslint.config.js` exists only in `nutrisnap-new/`
- Uses `@eslint/js` ^9.39.4
- Plugins: `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`
- No Prettier or formatting tool configured

## Type Checking

- No TypeScript
- `@types/react` and `@types/react-dom` are in devDependencies of `nutrisnap-new/` but serve no purpose without TypeScript

## Key Observations

- **Zero test infrastructure** — no test runner, no assertions, no coverage
- The `@types/react` packages in `nutrisnap-new/` are leftover from the Vite template and aren't used
- ESLint is configured but not integrated into any pre-commit hooks or CI
- No `.prettierrc`, `.editorconfig`, or formatting standards
