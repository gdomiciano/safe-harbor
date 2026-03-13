# Safe Harbor

A free, open-source, inclusive mental wellness Progressive Web App (PWA) supporting people with PTSD, depression, and anxiety.

**Live features:**

- Ambient calming particle background
- Guided breathing exercises (Box, 4-7-8, Calm Breath)
- Mood tracker with history
- Private journaling (stored locally)
- AI-powered compassionate affirmations (via Claude API)
- Crisis resources
- 15+ languages with RTL support

## Inclusivity principles

- Gender neutral language throughout
- Religiously agnostic — grounded in CBT, DBT, mindfulness
- No cultural or ethnic assumptions
- LGBTQ+ affirming
- Suitable for ages 13+
- WCAG 2.2 AA accessibility target

## Tech stack

| Layer      | Technology                        |
| ---------- | --------------------------------- |
| Frontend   | React 18 + Vite                   |
| AI         | Anthropic Claude API              |
| Storage    | Browser localStorage (client-side)|
| Backend    | Node.js API proxy *(planned)*     |
| Database   | Supabase *(planned)*              |
| Hosting    | Vercel *(planned)*                |

## Local setup

```bash
git clone https://github.com/safe-harbor/safe-harbor.git
cd safe-harbor
npm install
cp .env.example .env
# Add your Anthropic API key to .env
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment variables

| Variable                   | Description                                              |
| -------------------------- | -------------------------------------------------------- |
| `VITE_ANTHROPIC_API_KEY`   | Your Anthropic API key — never expose in production      |

> **Note:** The AI feature currently calls the Anthropic API directly from the browser. This is for local development only. Before any public deployment, move the API call to a backend route.

## Security status

See [SECURITY.md](SECURITY.md) for known issues and the roadmap to fix them.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE).
