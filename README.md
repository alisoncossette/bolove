# BoLove — Real People. Real Consent. Real Connection.

A verified dating platform built on the [Bolospot](https://bolospot.com) protocol, where **every person is provably real** and **consent is a bolo, not a swipe**.

![BoLove - Verified Dating with World ID](https://img.shields.io/badge/World%20ID-Verified-14b8a6?style=for-the-badge)
![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![Bolo Protocol](https://img.shields.io/badge/Bolo-Protocol-e879a0?style=for-the-badge)

## What Makes BoLove Different

### 🌐 World ID Required
Every person on BoLove is provably real. World ID uses iris biometrics to cryptographically prove you're a unique human without revealing who you are. This makes fake profiles and catfishing **cryptographically impossible**.

- **One person, one profile. Forever.**
- No bots, no fake accounts, no catfishing
- Privacy-preserving verification (no personal data shared)

### 🔐 Mutual Bolo Consent
Matches aren't one-sided. Both people must grant each other a "bolove bolo" before seeing each other's full profile or any personal information. This creates **true mutual consent**.

- No one-sided swiping or stalking
- Explicit permission required for every data share
- Instant, revocable grants

### 🎯 You Control Your Data
Choose exactly what to share with each match. Share calendar availability, location range, contact info, or even health status — only when **you** decide. Revoke any grant instantly.

- Granular permission controls
- Instant revocation
- No algorithmic manipulation
- No engagement dark patterns

---

## Core Concept

BoLove is dating where:
- **Every profile is verified** — World ID proof of personhood (required, no bypass)
- **Consent is explicit** — Both sides grant "bolos" (permissions) to match
- **Privacy is default** — You choose what to share, when to share it
- **Trust is built** — Through mutual, revocable consent grants

---

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **@worldcoin/minikit-js** — World ID verification (REQUIRED for all profiles)
- **Bolo Protocol** — Consent-based permission layer
- **Tailwind CSS** — Dark glassmorphism theme (bg: `#08090d`, accent: `#e879a0` pink/rose)

---

## Getting Started

### Prerequisites
- Node.js 18+ or compatible runtime
- pnpm, npm, or yarn
- A [World ID App ID](https://developer.worldcoin.org) (for production)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/bolove.git
cd bolove

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local with your World ID credentials
# NEXT_PUBLIC_WORLD_APP_ID=your_app_id_here
```

### Development

```bash
# Run the development server
pnpm dev

# Open http://localhost:3000
```

### Production Deployment

1. Set up World ID verification:
   - Create an app at [developer.worldcoin.org](https://developer.worldcoin.org)
   - Set `NEXT_PUBLIC_WORLD_APP_ID` and `NEXT_PUBLIC_WORLD_ACTION`

2. Configure Bolo API:
   - Set `BOLO_API_KEY` and `BOLO_API_URL`

3. Deploy:
```bash
pnpm build
pnpm start
```

---

## Project Structure

```
bolove/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── page.tsx              # Landing page
│   │   ├── verify/               # World ID verification
│   │   ├── setup/                # Profile setup
│   │   ├── discover/             # Browse verified profiles
│   │   ├── profile/[handle]/     # Individual profile view
│   │   ├── matches/              # Mutual matches & requests
│   │   ├── settings/             # Grant management
│   │   └── api/                  # API routes
│   │       ├── worldid/verify/   # World ID verification endpoint
│   │       ├── profiles/         # Profile CRUD
│   │       └── bolo/             # Bolo grant management
│   ├── components/               # React components
│   │   ├── ui/                   # UI primitives (Button, Card, Badge)
│   │   └── WorldIDVerifiedBadge.tsx
│   └── lib/
│       └── bolo/                 # Bolo protocol implementation
│           ├── types.ts          # TypeScript types
│           └── client.ts         # Bolo API client
├── .env.example                  # Environment variable template
└── README.md                     # This file
```

---

## Bolo Types for Dating

BoLove uses the following permission types:

| Bolo Type | Description |
|-----------|-------------|
| `profile:view` | See full profile (photos, bio) — **Required** |
| `calendar:free_busy` | See availability for scheduling dates |
| `location:city` | Share general location (city only) |
| `contact:signal` | Share Signal handle |
| `contact:phone` | Share phone number |
| `health:status` | Share health/STI status (high-trust, optional) |

---

## Key Features

### Landing Page (`/`)
- Hero section with "Real people. Real consent. Real connection."
- World ID badge prominently displayed
- Feature grid explaining verification, consent, and data control
- "How it works" walkthrough

### World ID Verification (`/verify`)
- **REQUIRED** to create a profile
- World ID proof verification
- Cannot be bypassed in production
- One person, one profile enforcement

### Profile Setup (`/setup`)
- Create username and bio
- Choose which bolos you're willing to grant
- All profiles are World ID verified by default

### Discover (`/discover`)
- Browse all verified profiles
- Every profile shows World ID verified badge
- Quick bolo request sending

### Profile View (`/profile/[handle]`)
- View public profile info
- See available permissions
- Send bolo request with selected permissions
- Mutual consent required to match

### Matches (`/matches`)
- View mutual matches (both sides granted)
- See pending bolo requests
- Grant or decline requests
- Manage active connections

### Settings (`/settings`)
- Update bolo preferences
- View all active grants
- Revoke access instantly
- View revocation history

---

## API Routes

### World ID
- `POST /api/worldid/verify` — Verify World ID proof

### Profiles
- `GET /api/profiles` — Get all profiles or specific profile
- `POST /api/profiles` — Create new profile
- `PATCH /api/profiles` — Update profile preferences

### Bolo Management
- `POST /api/bolo/request` — Send bolo request
- `GET /api/bolo/matches` — Get mutual matches
- `GET /api/bolo/requests/pending` — Get pending requests
- `GET /api/bolo/grants` — Get all grants
- `POST /api/bolo/grant/[requestId]` — Grant a request
- `POST /api/bolo/decline/[requestId]` — Decline a request
- `POST /api/bolo/revoke/[grantId]` — Revoke a grant

---

## Environment Variables

```bash
# World ID Configuration (REQUIRED)
NEXT_PUBLIC_WORLD_APP_ID=your_world_app_id_here
NEXT_PUBLIC_WORLD_ACTION=verify-human

# Bolo Protocol Configuration
BOLO_API_KEY=your_bolo_api_key_here
BOLO_API_URL=https://api.bolospot.com

# Optional: For production deployment
NEXT_PUBLIC_BOLO_API_URL=https://api.bolospot.com
```

---

## Design Philosophy

### Dark Glassmorphism
- Background: `#08090d` (deep dark)
- Accent Pink: `#e879a0` (love, warmth)
- Accent Teal: `#14b8a6` (trust, verification)
- Glass elements with `backdrop-filter: blur()`

### Typography
- Geist Sans for UI
- Clear hierarchy with bold headings
- Accessible contrast ratios

### No Dark Patterns
- No infinite scroll addiction
- No FOMO mechanisms
- No hidden costs or premium features that gate safety
- Transparent consent at every step

---

## Key Messages

> **"Every person on BoLove is provably real."**

> **"Consent is a bolo, not a swipe."**

These two lines capture the essence of BoLove:
1. **World ID verification** makes authenticity cryptographic, not trust-based
2. **Bolo consent** makes permission explicit, mutual, and revocable

---

## Roadmap

- [ ] Database integration (PostgreSQL + Prisma)
- [ ] Production World ID verification
- [ ] Real-time notifications
- [ ] Chat/messaging with e2e encryption
- [ ] Calendar integration for date scheduling
- [ ] Health status verification partnerships
- [ ] Mobile app (React Native + MiniKit)

---

## Contributing

BoLove is open to contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## License

MIT License - see [LICENSE](LICENSE) for details

---

## Acknowledgments

- **[Worldcoin](https://worldcoin.org)** for World ID proof of personhood
- **[Bolospot](https://bolospot.com)** for the consent protocol
- Built with ❤️ for a world where online dating is safe, real, and consensual

---

**Built on trust. Verified by proof. Powered by consent.**
