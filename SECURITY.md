# Security Policy

## Reporting a vulnerability

**Please do not file a public GitHub issue for security vulnerabilities.**

To report a security problem privately, use GitHub's built-in mechanism:
**Security → Report a vulnerability** (top of this repo on GitHub).

Alternatively, email the maintainer directly (see `git log --format='%ae'` for
the active address).

A useful report includes:

1. A description of the vulnerability and what an attacker could achieve.
2. Reproduction steps — the shorter, the better.
3. The conditions required (browser, OS, screen size, user-input sequence).
4. A suggested mitigation if you have one.

## Threat model — what's in-scope

Dialekto is a **fully client-side React/Vite app** — no backend, no
auth, no remote storage. The attack surface is small but real.

| Class                                                                              | In-scope?       | Notes                                                                                       |
| ---------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------- |
| XSS via user-typed strings rendered as `dangerouslySetInnerHTML`                   | ✅ High         | Should never happen — flag any `dangerouslySetInnerHTML` we ship                            |
| Prototype-pollution attacks via `localStorage` payloads                            | ✅ Medium       | Zustand persistence reads localStorage on startup; tampered keys must not crash or escalate |
| Open-redirect via router-state pushed by malicious link                            | ✅ Medium       | React Router DOM routes are static; report any dynamic route from user input                |
| Vulnerabilities in `react`, `react-router-dom`, `framer-motion`, `zustand`, `cmdk` | ✅ In-scope     | Tracked via Dependabot                                                                      |
| Vulnerabilities in Vite, TypeScript, Tailwind, ESLint dev-deps                     | ✅ Low-priority | Build-time only — not a runtime risk for users, but still worth fixing                      |
| Service Worker that caches a stale malicious version                               | ✅ In-scope     | The SW lives at `/sw.js` if shipped; any cache-poisoning angle is a finding                 |
| Issues in the upstream Vite / React / Tailwind libs                                | ❌ Out-of-scope | Report upstream                                                                             |
| Data integrity in user-contributed dialect content                                 | ⚠️ Editorial    | Inappropriate strings in the dataset are reviewed via PR, not security                      |
| User asking for offensive content via the data                                     | ⚠️ Out-of-scope | The dataset documents Schimpfwörter as cultural artifacts — see CODE_OF_CONDUCT             |

## Hardening checklist (developer-facing)

- [ ] No `dangerouslySetInnerHTML` anywhere — all user-facing strings
      go through React's auto-escaping
- [ ] All `useState` / `localStorage` reads from Zustand are
      validated against the expected shape before use (tampered storage
      should not produce TS-`any` propagation)
- [ ] No `eval()` / `new Function()` / `setTimeout(string)` constructs
- [ ] No third-party scripts loaded from random CDNs — only fonts.googleapis.com
- [ ] Build assets are content-hashed (Vite default) so a cache-poisoning
      attack must compromise the host, not just a single URL
- [ ] If we add a Service Worker: explicit cache-versioning, scoped to
      same-origin, no opaque-response caching of cross-origin resources

## Privacy

Dialekto stores **everything locally** — favorites, streak, progress,
theme — in `localStorage`. We don't ship analytics, error-tracking, or
remote logging. A user clearing localStorage erases all their data;
there's nothing to delete server-side.

## Response timeline

| Severity | Acknowledgement | Fix target |
| -------- | --------------- | ---------- |
| Critical | 1 business day  | 7 days     |
| High     | 2 business days | 14 days    |
| Medium   | 3 business days | 30 days    |
| Low      | 5 business days | 90 days    |

## Supported versions

Only the latest commit on the **default branch** and the most recent tagged
release receive security patches. There are no long-term-support branches.

## Coordinated disclosure

After a fix is shipped we will publish a GitHub Security Advisory and credit
the reporter (with their consent). Please allow us the agreed fix window
before any public disclosure or PoC posting.
