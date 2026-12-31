# Contributing to DevToolkit

Thanks for considering a contribution!

## Ways to contribute

- Report a reproducible bug.
- Suggest a useful developer utility.
- Improve accessibility, performance or mobile usability.
- Fix an issue or add a well-scoped feature.
- Improve documentation or examples.

## Before opening an issue

1. Search existing issues to avoid duplicates.
2. Include your browser and operating system when reporting a bug.
3. Provide clear steps to reproduce the problem.
4. Never include passwords, API keys or other secrets in issue reports.

## Development

DevToolkit is a dependency-free static website using browser-native JavaScript modules.

1. Fork the repository and clone your fork.
2. Create a branch: `git switch -c feature/short-description`.
3. Run a local server with `python -m http.server 8000`.
4. Test the affected tool in a modern browser, including invalid and empty input.
5. Keep changes focused and use descriptive commit messages.
6. Open a pull request describing the change and how you tested it.

## Adding a tool

1. Add a tool definition to `assets/js/tools.js`.
2. Give it a unique, lowercase `id`, a clear name, category and description.
3. Implement its renderer using DOM APIs and `textContent` for untrusted text.
4. Handle invalid input and show clear feedback through the provided `setMessage` callback.
5. Keep processing local unless a change has been discussed and documented.
6. Update the feature table and roadmap in `README.md`.

## Code style

- Use semantic HTML and accessible labels.
- Prefer browser APIs over dependencies for small tasks.
- Do not use `innerHTML` with user-provided content.
- Avoid collecting or transmitting user input.
- Keep functions small and names descriptive.
