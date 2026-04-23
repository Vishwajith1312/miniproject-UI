# Git Commit Standards

This document defines the standardized git commit message formats for the NutriSnap project, ensuring consistency across debug sessions and phase completions.

## Core Format

NutriSnap follows the [Conventional Commits](https://www.conventionalcommits.org/) specification.

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types
- **feat**: A new feature for the user (e.g., `feat(phase-3): add camera scanning`).
- **fix**: A bug fix (e.g., `fix(nav): resolve mobile menu overflow`).
- **docs**: Documentation only changes (e.g., `docs: update setup instructions`).
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc).
- **refactor**: A code change that neither fixes a bug nor adds a feature.
- **perf**: A code change that improves performance.
- **test**: Adding missing tests or correcting existing tests.
- **chore**: Changes to the build process or auxiliary tools and libraries such as documentation generation.

## Specialized Scopes

### Phase Completions
When completing a task or a full phase, use the `phase-<ID>` scope.
- **Format**: `feat(phase-<ID>): <clear-description>`
- **Example**: `feat(phase-1): implement UI shell and responsive navbar`
- **Example**: `chore(phase-4): integrate vision API mock data`

### Debug Sessions
When resolving an issue documented in `.planning/debug/`, use the `debug` scope or the specific component scope.
- **Format**: `fix(<scope>): <summary> - [Debug: <session-name>]`
- **Example**: `fix(auth): resolve token refresh loop - [Debug: auth-session-fail]`
- **Example**: `chore(debug): archive resolved dashboard-navigation-bug session`

## Best Practices

1. **Imperative Mood**: Use the imperative mood in the subject line (e.g., "add" instead of "added" or "adds").
2. **Capitalization**: The subject line should be lowercase (after the type/scope).
3. **Punctuation**: Do not end the subject line with a period.
4. **Length**: Keep the subject line under 50 characters.
5. **Body**: Use the body to explain the *what* and *why* (not the *how*) if the change is complex. Wrap body lines at 72 characters.

## Examples

- `feat(phase-5): build meal history dashboard with recharts`
- `fix(scanner): correct bounding box offset on high-res displays`
- `docs: add git commit standards to planning directory`
- `refactor(ui): extract Button component to common/`
