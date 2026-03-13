# Contributing to Safe Harbor

Thank you for helping make mental wellness tools more accessible and inclusive.

## Ground rules

- Be kind and respectful in all interactions.
- All contributions must uphold the project's inclusivity principles (see README).
- No gendered, religious, or culturally-biased language in UI strings, prompts, or code comments.

## Development setup

```bash
git clone https://github.com/safe-harbor/safe-harbor.git
cd safe-harbor
npm install
cp .env.example .env
npm run dev
```

## Commit format

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add breathing exercise timer
fix: correct RTL layout for Arabic
a11y: add aria-label to mood buttons
i18n: add Swedish translations
docs: update security known issues
```

## Accessibility standards

All UI changes must maintain or improve **WCAG 2.2 AA** compliance:

- Colour contrast: 4.5:1 minimum for text, 3:1 for UI components
- All interactive elements must be keyboard accessible
- All non-text content must have text alternatives
- No flashing content
- All form inputs must have associated labels

Test with a screen reader before submitting UI PRs.

## Translation guide

Translations live in the language selector in `src/App.jsx`. To add a language:

1. Add an entry to the `LANGUAGES` array with `{ code, label, rtl? }`.
2. If RTL, verify the layout renders correctly with `dir="rtl"`.
3. The AI affirmation feature uses the language code to request a response in that language.

## Reporting issues

Open an issue on GitHub. For security vulnerabilities, see [SECURITY.md](SECURITY.md).
