# Security Policy

## Reporting a vulnerability

Please do **not** open a public GitHub issue for security vulnerabilities.

Instead, email the maintainers at: **security@safe-harbor.app** (placeholder — update before going public).

We will acknowledge within 48 hours and aim to release a fix within 14 days.

## Known issues (pre-production)

These are tracked and must be resolved before any public deployment.

| Priority | Issue | Status |
|---|---|---|
| Critical | API key exposed in browser — Anthropic call made from frontend | Open |
| High | No server-side rate limiting on AI endpoint | Open |
| High | No input sanitisation on journal text before AI submission | Open |
| High | localStorage data is unencrypted | Open |
| Medium | No Content Security Policy headers | Open |
| Medium | AI response not validated — no fallback UI for malformed responses | Open |

## Supported versions

This project is pre-release (Phase 1). Only the latest commit on `main` is supported.
