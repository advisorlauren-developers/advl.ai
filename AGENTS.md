# Agent Instructions

## Code

- Use the `svelte-code-writer` and `svelte-core-bestpractices` skills when writing, editing, or reviewing Svelte and SvelteKit code.
- Organize code by feature and keep each module focused on a clear responsibility.
- Keep files manageable. Split large files by responsibility without creating unnecessary files or functions.
- Move shared logic into common modules or `utils/`. Keep feature-specific logic within its feature.
- Allow short, simple duplication when extraction would add complexity. Avoid unnecessary abstractions.
- Write brief comments in English, focusing on intent and non-obvious behavior.
- Use clear names and familiar words. Avoid uncommon terms and unclear abbreviations.

## Design

- Use the `css-design-system` skill for styles, tokens, themes, and shared UI components.

## Git

- Prefer SSH over HTTPS for remotes and Git operations.
- Use the `commit-message` skill for commit messages.
