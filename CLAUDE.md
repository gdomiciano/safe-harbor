# CLAUDE.md — Safe Harbor Project Instructions

This file provides context and instructions for Claude Code when working on the Safe Harbor project.

---

## 🌿 Project Overview

Safe Harbor is a free, open-source, inclusive mental wellness Progressive Web App (PWA) supporting people with PTSD, depression, and anxiety. It features calming ambient experiences, guided breathing exercises, mood tracking, journaling, and AI-powered motivational messages.

**Core principles:** Gender neutral · Religiously agnostic · Culturally unbiased · LGBTQ+ affirming · Age neutral · WCAG 2.2 AA · Multilingual (15+ languages, RTL support)

---

## 📁 Project Structure

```
safe-harbor/
├── src/
│   └── App.jsx              # Main application (all components in one file for now)
├── public/
├── .env                     # Local only — never commit
├── .env.example             # Committed — template with no real keys
├── .gitignore               # Prevents secrets and build files from being committed
├── CLAUDE.md                # This file
├── CONTRIBUTING.md          # Contribution guidelines
├── LICENSE                  # MIT licence
├── README.md                # Project homepage and setup guide
├── SECURITY.md              # Security policy and known issues
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 First Steps (Folder Already Created)

The `safe-harbor/` folder already exists. Follow these steps in order:

### Step 1 — Initialise the Vite project inside the existing folder
```bash
cd safe-harbor
npm create vite@latest . -- --template react
# When prompted "Current directory is not empty" → select "Ignore files and continue"
npm install
```

### Step 2 — Copy the generated files into place
The following files were generated in Claude.ai and must be copied manually into the project root before proceeding. See the **Generated Files Reference** section below for the content of each file.

| File | Destination |
|---|---|
| App code | `src/App.jsx` — replace the default Vite content entirely |
| README | `README.md` — replace the default |
| LICENSE | `LICENSE` — new file |
| .gitignore | `.gitignore` — replace the default |
| .env.example | `.env.example` — new file |
| CONTRIBUTING.md | `CONTRIBUTING.md` — new file |
| SECURITY.md | `SECURITY.md` — new file |
| CLAUDE.md | `CLAUDE.md` — this file |

### Step 3 — Create your local .env
```bash
cp .env.example .env
# Open .env and add your real Anthropic API key
```

### Step 4 — Test locally
```bash
npm run dev
# Open http://localhost:5173
```

### Step 5 — Verify .env is not tracked
```bash
git status
# Confirm .env does NOT appear in the list before any commit
```

### Step 6 — Initialise Git and push to GitHub
```bash
git init
git add .
git status                  # Double-check .env is NOT listed
git commit -m "feat: initial commit — Safe Harbor wellness app"
gh repo create safe-harbor --public --description "An inclusive mental wellness app for PTSD, depression & anxiety"
git push -u origin main
```

### Step 7 — Add GitHub repo topics
On GitHub → your repo → gear ⚙️ next to "About":
```
mental-health wellness accessibility wcag react open-source ptsd anxiety depression multilingual
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Inline styles (no CSS framework) |
| AI | Anthropic Claude API (`claude-sonnet-4-20250514`) |
| Storage | Browser `localStorage` (client-side only, for now) |
| Backend | **To do** — Node.js / Next.js API routes |
| Database | **To do** — Supabase |
| Hosting | **To do** — Vercel |
| Auth | **To do** — Supabase Auth |

---

## 🔐 Security — Critical Known Issues

> These must be fixed before the app is shared publicly.

| Priority | Issue | Action Required |
|---|---|---|
| 🔴 Critical | API key exposed in browser | Move Anthropic API call to a backend route. Never expose key in frontend code. |
| 🟠 High | No rate limiting | Add cooldown on frontend button + server-side rate limiting |
| 🟠 High | No input sanitisation | Sanitise journal text before sending to AI. Add 500 char max. |
| 🟠 High | localStorage unencrypted | Warn users or encrypt sensitive journal data |
| 🟡 Medium | No Content Security Policy | Add CSP headers via vercel.json or Next.js config |
| 🟡 Medium | AI response not validated | Add error handling and fallback UI for failed AI calls |

---

## ♿ Accessibility Standards

All changes must maintain or improve **WCAG 2.2 AA** compliance:

- Colour contrast: 4.5:1 minimum for text, 3:1 for UI components
- All interactive elements must be keyboard accessible
- All non-text content must have text alternatives (`aria-label`, `aria-hidden`)
- No flashing content
- All form inputs must have associated labels
- Screen reader test before any UI PR is merged

**Known gaps to fix (Phase 6):**
- `prefers-reduced-motion` not yet respected for ambient particle animation
- Custom high-visibility focus rings not yet implemented
- Font size preference setting not yet available

---

## 🌍 Inclusivity Rules

When writing any content, prompts, UI strings, or AI system prompts:

- ❌ No gendered language (he/she/his/her) — use "they/them" or neutral phrasing
- ❌ No religious references — grounded in CBT, DBT, mindfulness only
- ❌ No cultural or ethnic assumptions
- ✅ LGBTQ+ affirming at all times
- ✅ Suitable for ages ~13 and up
- ✅ All UI must work in RTL languages (Arabic, Hebrew, etc.)

---

## 🗂️ Notion Project Management

This project is tracked in Notion:

- **Project Hub:** https://www.notion.so/3223e19f976181898ea1f02f09d4045d
- **Documentation:** https://www.notion.so/3223e19f97618139b6dee5577f2f21a6
- **Kanban Board:** https://www.notion.so/c4c2ffa9a7d94cc2b270c9cda71f20e7

Update ticket statuses in Notion as you complete work.

---

## 📋 Development Phases

| Phase | Focus | Status |
|---|---|---|
| 1 — Foundation | GitHub, Vite setup, README, file structure | 🟡 In Progress |
| 2 — Backend | API proxy, rate limiting, input sanitisation, CSP | 🔴 To Do |
| 3 — Deploy | Vercel deployment, GitHub Actions CI/CD | 🔴 To Do |
| 4 — GDPR | Consent banner, delete data, privacy policy, DPA | 🔴 To Do |
| 5 — Auth | Supabase user accounts, cross-device journal sync | 🔴 To Do |
| 6 — Accessibility | Reduced motion, focus rings, screen reader testing | 🔴 To Do |

---

## 📄 Generated Files Reference

All files below were generated in a Claude.ai conversation on 2026-03-13. Copy each artifact's content into the corresponding file.

| File | Claude.ai Artifact ID | Description |
|---|---|---|
| `src/App.jsx` | `safe-harbor` | Full React application — ambient scene, breathing exercises, mood tracker, journal, AI motivational card, crisis resources |
| `README.md` | `readme` | Project homepage, setup guide, inclusivity principles, contributing info |
| `LICENSE` | `license` | MIT licence — 2026 Safe Harbor Contributors |
| `.gitignore` | `gitignore` | Ignores node_modules, .env, dist, build, logs, editor files |
| `.env.example` | `env-example` | Template showing required environment variables (no real keys) |
| `CONTRIBUTING.md` | `contributing` | How to contribute, commit format, accessibility standards, translation guide |
| `SECURITY.md` | `security` | Vulnerability reporting process, known security issues tracker |
| `CLAUDE.md` | `claude-md` | This file — Claude Code instructions |

---

## 💬 Useful Claude Code Prompts to Get Started

Once inside the project folder with Claude Code running (`claude`), try:

```
Set up the GitHub repo and push the project following the steps in CLAUDE.md
```
```
Create a Next.js API route to proxy the Anthropic API call and remove the key from the frontend
```
```
Add prefers-reduced-motion support to the ambient particle animation
```
```
Add a GDPR consent banner that appears before the first AI API call
```
```
Add a 'Delete all my data' button that clears localStorage
```
```
Add input sanitisation and a 500 character limit to the journal text area
```
```
Run a security audit and fix the issues listed in SECURITY.md
```
