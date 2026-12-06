# SocketRTC

A full-stack real-time video calling and chat application built with **Next.js 15** and **NestJS**, featuring a **custom-built WebRTC signaling gateway** (`Socket.io`) and optional **message translation** via the `DeepL` API.

> [!NOTE]
> This repository is configured for **local development and self-hosting**. It does not require any paid cloud services—everything runs on `localhost`.

---

## Features

- **1:1 Peer-to-Peer Video Calling**: Native `RTCPeerConnection` with custom Socket.io signaling (`offer`, `answer`, `ice-candidate`)—no third-party video SDKs.
- **Real-Time Chat & Presence**: Instant messaging, friend requests, online/offline indicators, and global incoming-call notifications.
- **Message Translation (Optional)**: Translates chat messages on demand with the `DeepL` API, returning the original text when no key is configured or the service is unavailable.
- **Authentication**: JWT-based auth (HTTP-only cookies) plus optional Google OAuth 2.0 (`passport-google-oauth20`).
- **Media Uploads**: Local file upload handling via `multer` served from `backend/public/uploads`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | Next.js 15 (React 19, Turbopack), Tailwind CSS, DaisyUI, Zustand, TanStack Query, Axios, `socket.io-client` |
| **Backend** | NestJS 11, TypeScript, Mongoose (MongoDB), Socket.io, Passport (JWT + Google OAuth2), Winston |
| **Translation** | DeepL API (optional) |

---

## Local Setup

### Prerequisites

- **Node.js** `v18+`
- **pnpm** (`npm install -g pnpm`)
- **MongoDB** (local `mongod`, Docker, or a free MongoDB Atlas cluster)
- **Docker** *(optional, only needed if you want message translation)*

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd SocketRTC
```

### 2. Backend Setup

```bash
cd backend
pnpm install
cp .env.example .env
```

Edit `backend/.env` and set at minimum:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

JWT_SECRET=replace_with_a_long_random_string
MONGO_URI=mongodb://localhost:27017/socketrtc

# Optional: Google OAuth (leave blank if using email/password only)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

# Optional: DeepL (free Developer key: 1M characters, no card required)
DEEPL_API_KEY=
```

Start the backend:

```bash
pnpm start:dev
```

The API and Socket.io server will listen on `http://localhost:3001`.

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
pnpm install
cp .env.example .env
```

Verify `frontend/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Start the frontend:

```bash
pnpm dev
```

Visit `http://localhost:3000`.

### 4. Translation Service *(Optional)*

Chat translation uses the [DeepL API](https://developers.deepl.com/). Create a free key and put it in `backend/.env`:

```env
DEEPL_API_KEY=your-key-here
```

Free keys end in `:fx` and are called on `api-free.deepl.com`; the service picks the host automatically. Without a key the endpoint still answers, returning each message untranslated (`translated: false`) instead of an error.

---

## Project Strengths & Weaknesses

### Strengths
- **Full Ownership of WebRTC Signaling**: Signaling is implemented directly in `backend/src/chat/gateways/video.gateway.ts` and `frontend/src/components/Chat/VideoPage.tsx` rather than wrapping a paid SDK.
- **Clean Monorepo Separation**: Clear boundary between the NestJS REST/WebSocket API (`backend/`) and Next.js App Router UI (`frontend/`), with environment-driven CORS (`backend/src/utils/cors.ts`).
- **Translation On Demand**: A message is only sent to DeepL when a user asks to translate it, and results are cached in memory for 30 minutes so toggling the language does not spend quota twice.

### Weaknesses & Known Limitations
- **No TURN Server Configured**: WebRTC relies on STUN/direct P2P. Calls work reliably on `localhost` and most home/office networks, but symmetric NATs or strict corporate firewalls may block media without a TURN relay (e.g., `coturn`).
- **1:1 Calls Only**: The signaling gateway is designed for two-peer rooms, not multi-party SFU/mesh conferencing.
- **No Automated Test Suite Yet**: `backend/src` currently has no `*.spec.ts` unit tests; verification relies on manual E2E testing and build checks.

---

## Build & Bundle Metrics

Measured locally on Node.js + `pnpm`:

| Check | Result | Details |
| --- | --- | --- |
| **Backend Build** (`cd backend && pnpm build`) | ✅ Passed | `nest build` completed in **2.78s** (0 TypeScript errors) |
| **Frontend Build** (`cd frontend && pnpm build`) | ✅ Passed | `next build` (Next.js 15.5.29) compiled in **1.11s** (8.01s total), **13/13** routes generated |
| **Frontend Type & ESLint Check** | ✅ Passed | 0 errors (4 `react-hooks/exhaustive-deps` warnings) |
| **Shared First Load JS** | **102 kB** | `/call/[id]`: **153 kB** total (5.96 kB route) · `/chat/[id]`: **171 kB** total (11 kB route) |

> **Runtime checks:** During a local call, you can inspect live ICE connection state, round-trip time (RTT), and bitrate in `chrome://webrtc-internals`.

---

## License

[MIT](https://choosealicense.com/licenses/mit/)
