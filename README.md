<div align="center">

<br/>

<img src="https://img.icons8.com/emoji/96/000000/crystal-ball.png" width="80"/>

# 🔮 Hamara Pandit Vault

### Secure Consultation Recording Manager

*A premium, full-stack platform for astrologers and clients to securely upload, manage, and stream consultation recordings.*

<br/>

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

<br/>

---

**[🚀 Live Demo](#-quick-start)** · **[📖 Documentation](#-architecture)** · **[🛠️ Setup Guide](#-getting-started)** · **[📝 Project Notes](./PROJECT_NOTES.md)**

---

</div>

<br/>

## ✨ Features

<table>
<tr>
<td width="50%">

### 🧑‍💼 Astrologer Portal
- 📊 **Real-time Dashboard** — Live session stats pulled from PostgreSQL
- ☁️ **Drag & Drop Uploads** — Upload `.mp3` / `.wav` files via secure `multer` pipeline
- 📋 **Session Tracker** — View all consultations with live status badges *(Ready / Processing / Failed)*
- 🔐 **Role-based Access** — Astrologers only see their own client sessions

</td>
<td width="50%">

### 👤 Client Vault
- 🎵 **Custom Audio Player** — Beautiful, fully functional player with seek, volume, and real streaming
- 📁 **Secure Recording Access** — Clients can only access recordings linked to their sessions
- 🗓️ **Session History** — Browse past consultations by date, astrologer, and duration
- 🧊 **Cold Storage Ready** — Architecture supports auto-archival of old recordings

</td>
</tr>
</table>

<br/>

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                     │
│                                                         │
│   ┌──────────┐  ┌──────────────┐  ┌──────────────────┐  │
│   │  Login   │  │  Astrologer  │  │  Client Vault    │  │
│   │  Page    │  │  Dashboard   │  │  + Audio Player  │  │
│   └──────────┘  └──────────────┘  └──────────────────┘  │
│         React 19 + Vite + Tailwind CSS + Shadcn UI      │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTP (REST API)
                           ▼
┌─────────────────────────────────────────────────────────┐
│                  SERVER (Express.js)                     │
│                    Port: 3001                            │
│                                                         │
│   ┌─────────────────┐  ┌──────────────┐  ┌───────────┐  │
│   │  GET /sessions  │  │ GET /record  │  │ POST      │  │
│   │  (Astrologer)   │  │ (Client)     │  │ /upload   │  │
│   └────────┬────────┘  └──────┬───────┘  └─────┬─────┘  │
│            │                  │               │         │
│            ▼                  ▼               ▼         │
│   ┌─────────────────────────────────────────────────┐   │
│   │               PostgreSQL (pg driver)            │   │
│   │   users ◄──► consultations ◄──► recordings      │   │
│   └─────────────────────────────────────────────────┘   │
│                                              │          │
│                                     ┌────────▼───────┐  │
│                                     │  /uploads/     │  │
│                                     │  (multer disk) │  │
│                                     └────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

<br/>

## 🛠️ Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| **Node.js** | v18+ |
| **PostgreSQL** | v14+ |
| **npm** | v9+ |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/hamara-pandit-vault.git
cd hamara-pandit-vault
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Set Up the Database

Make sure PostgreSQL is running, then execute the schema file:

```bash
psql -U postgres -f server/db/schema.sql
```

> This creates the `users`, `consultations`, and `recordings` tables and inserts demo seed data.

### 4️⃣ Run the Full-Stack App

```bash
npm run dev
```

This uses `concurrently` to spin up **both** servers simultaneously:

| Service | URL | Description |
|---------|-----|-------------|
| 🖥️ **Frontend** | `http://localhost:3000` | Vite + React SPA |
| ⚙️ **Backend** | `http://localhost:3001` | Express REST API |

<br/>

## 📂 Project Structure

```
hamara-pandit-vault/
├── components/               # Shared React components
│   ├── ui/                   # Shadcn UI primitives (Button, Card, Dialog, Slider, etc.)
│   ├── AudioPlayer.tsx       # Custom audio player with HTML5 Audio API integration
│   └── UploadModal.tsx       # File upload modal with FormData + multer
│
├── src/
│   ├── app/
│   │   ├── login/page.tsx          # Split-screen login (Client / Astrologer tabs)
│   │   └── dashboard/
│   │       ├── astrologer/page.tsx  # Pandit portal — upload & track sessions
│   │       └── client/page.tsx      # Client vault — browse & play recordings
│   ├── App.tsx               # React Router configuration
│   ├── main.tsx              # App entry point
│   └── index.css             # Tailwind + custom theme tokens
│
├── server/
│   └── db/
│       └── schema.sql        # PostgreSQL schema + seed data
│
├── server.js                 # Express backend (API routes + multer + pg)
├── uploads/                  # Uploaded audio files (created at runtime)
├── vite.config.ts            # Vite configuration
├── package.json
└── README.md                 # ← You are here
```

<br/>

## 🔌 API Reference

### `GET /api/astrologer/sessions`

Returns all consultation sessions for the logged-in astrologer.

```json
[
  {
    "id": "session-1",
    "clientName": "Rahul Sharma",
    "date": "2024-03-24T10:00:00.000Z",
    "duration": "45 min",
    "status": "completed",
    "audioUrl": "http://localhost:3001/uploads/recording.mp3"
  }
]
```

### `GET /api/client/recordings`

Returns all recordings accessible to the logged-in client.

```json
[
  {
    "id": "rec-1",
    "astrologerName": "Pt. Ramesh Tiwari",
    "date": "2024-03-24T10:00:00.000Z",
    "duration": "45 mins",
    "audioUrl": "http://localhost:3001/uploads/recording.mp3"
  }
]
```

### `POST /api/upload`

Upload an audio file and link it to a consultation.

| Parameter | Type | Description |
|-----------|------|-------------|
| `audio` | `File` | The audio file (`.mp3`, `.wav`) |
| `consultationId` | `string` | ID of the consultation to link |

```bash
curl -X POST http://localhost:3001/api/upload \
  -F "audio=@recording.mp3" \
  -F "consultationId=session-2"
```

<br/>

## 🎨 Design System

The UI follows a carefully crafted **"Cosmic Dark"** design language:

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `slate-950` | Main background |
| `--bg-card` | `slate-900/40` | Glass card surfaces |
| `--accent-warm` | `amber-500` | CTA buttons, highlights |
| `--accent-cool` | `indigo-600` | Secondary actions, glows |
| `--text-primary` | `slate-100` | Headings |
| `--text-muted` | `slate-400` | Body text |
| `--glow` | `blur-[100px]` | Background ambient lighting |

<br/>

## 🗄️ Database Schema

```sql
users              consultations           recordings
┌──────────┐       ┌────────────────┐      ┌──────────────┐
│ id (PK)  │◄──┐   │ id (PK)        │  ┌──►│ id (PK)      │
│ role     │   ├──►│ astrologer_id  │  │   │ consultation │
│ name     │   │   │ client_id      │◄─┘   │ _id (FK)     │
│ email    │   └──►│ date           │      │ file_url     │
└──────────┘       │ duration       │      │ duration     │
                   │ status         │      │ size_bytes   │
                   └────────────────┘      └──────────────┘
```

<br/>

## 🚀 Deployment

For production, build the frontend and serve it via Express:

```bash
npm run build          # Builds the Vite frontend to /dist
node server.js         # Serves API + static frontend
```

> **Tip:** For cloud deployment, consider Railway, Render, or a simple VPS with `pm2` for process management.

<br/>

## 📜 License

This project was built as an internship submission for **Hamara Pandit**.

<br/>

---

<div align="center">

**Built with ☕ and 🔮 by Yug Arora**

*Chitkara University · BE CSE 2023-27*

</div>
