# SocketRTC

A full-stack real-time video calling and chat application built with **Next.js 15** and **NestJS**, featuring a **custom-built WebRTC signaling gateway** (`Socket.io`) and optional **self-hosted message translation** (`LibreTranslate`).

> [!NOTE]
> This repository is configured for **local development and self-hosting**. It does not require any paid cloud services—everything runs on `localhost`.

---

## Features

- **1:1 Peer-to-Peer Video Calling**: Native `RTCPeerConnection` with custom Socket.io signaling (`offer`, `answer`, `ice-candidate`)—no third-party video SDKs.
- **Real-Time Chat & Presence**: Instant messaging, friend requests, online/offline indicators, and global incoming-call notifications.
- **Message Translation (Optional)**: Integrates with a local `LibreTranslate` instance for translating chat messages.
- **Authentication**: JWT-based auth (HTTP-only cookies) plus optional Google OAuth 2.0 (`passport-google-oauth20`).
- **Media Uploads**: Local file upload handling via `multer` served from `backend/public/uploads`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | Next.js 15 (React 19, Turbopack), Tailwind CSS, DaisyUI, Zustand, TanStack Query, Axios, `socket.io-client` |
| **Backend** | NestJS 11, TypeScript, Mongoose (MongoDB), Socket.io, Passport (JWT + Google OAuth2), Winston |
| **Translation** | LibreTranslate (Docker, optional) |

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
cd Streamify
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
MONGO_URI=mongodb://localhost:27017/streamify

# Optional: Google OAuth (leave blank if using email/password only)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_CALLBACK_URL=http://localhost:3001/auth/google/callback

# Optional: LibreTranslate
LIBRETRANSLATE_URL=http://localhost:5009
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

To enable chat message translation locally using Docker:

```bash
docker run -d --name streamify-libretranslate -p 5009:5000 libretranslate/libretranslate:latest
```

---

## Project Strengths & Weaknesses

### Strengths
- **Full Ownership of WebRTC Signaling**: Signaling is implemented directly in `backend/src/chat/gateways/video.gateway.ts` and `frontend/src/components/Chat/VideoPage.tsx` rather than wrapping a paid SDK.
- **Clean Monorepo Separation**: Clear boundary between the NestJS REST/WebSocket API (`backend/`) and Next.js App Router UI (`frontend/`), with environment-driven CORS (`backend/src/utils/cors.ts`).
- **Privacy-Friendly Translation**: Uses self-hosted LibreTranslate instead of sending chat messages to external paid translation APIs.

### Weaknesses & Known Limitations
- **No TURN Server Configured**: WebRTC relies on STUN/direct P2P. Calls work reliably on `localhost` and most home/office networks, but symmetric NATs or strict corporate firewalls may block media without a TURN relay (e.g., `coturn`).
- **Local Disk File Storage**: Uploaded avatars/media are stored in `backend/public/uploads/`, which is not suitable for ephemeral/multi-instance cloud deployments without swapping to S3/GCS.
- **1:1 Calls Only**: The signaling gateway is designed for two-peer rooms, not multi-party SFU/mesh conferencing.
- **No Automated Test Suite Yet**: `backend/src` currently has no `*.spec.ts` unit tests; verification relies on manual E2E testing and build checks.

---

## Verification & Metrics

You can verify the project's health locally using these commands:

| Metric | How to Check | What It Proves |
| --- | --- | --- |
| **Backend Build & Type-Safety** | `cd backend && pnpm build` | Zero TypeScript compilation errors |
| **Frontend Production Build** | `cd frontend && pnpm build` | All Next.js routes, SSR/CSR boundaries, and types compile cleanly |
| **Linting** | `cd backend && pnpm lint` / `cd frontend && pnpm lint` | Code style and ESLint rules pass |
| **WebRTC Connection & Latency** | Open `chrome://webrtc-internals` during a call | Inspect ICE candidate pair, round-trip time (RTT), packet loss, and bitrate |
| **API Response Time** | `curl -w "%{time_total}s\n" -o /dev/null -s http://localhost:3001/health` (or any endpoint) | Local REST endpoint latency |

---

## License

[MIT](https://choosealicense.com/licenses/mit/)
