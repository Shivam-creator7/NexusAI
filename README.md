# Nexus AI - Next-Gen Adaptive AI Tutor Studio

Where speed meets intelligence — a full-stack AI learning platform featuring structured milestone-based mastery, multi-format document curriculum deconstruction, checkpoint quizzes, and real-time contextual doubt solving.

---

## 🌟 Key Features

- 🧠 **Dynamic Tutor Studio (Knobs Control)**:
  - **Difficulty Levels**: Beginner, Intermediate, Advanced, Expert
  - **Learning Goals**: Deep Understanding, Interview Prep, Practical Projects, Master Internals
  - **Interaction Modes**: Socratic Dialogue, Learn by Doing, Explain First
  - **Languages**: Authentic Khatarnak Hinglish & Modern Technical English
  - **Pedagogical Pacing**: 1 to 10 sequential milestones with custom questions separation

- 📄 **Document Studio (Upload & Master)**:
  - Supports **PDF**, **PPTX**, **DOCX**, and **TXT** files.
  - Deconstructs uploaded documents into progressive learning milestones with bounded token excerpts for blazing-fast responses (<2s).

- 🎯 **Interactive Checkpoint Quizzes**:
  - Auto-generated conceptual MCQs at each milestone with instant feedback, answer explanations, and dynamic retry options.

- 💬 **Contextual Doubt Copilot**:
  - Slide-out assistant grounded directly in the active lesson context and uploaded source material.

- 📐 **Rich KaTeX & Markdown Rendering**:
  - Full LaTeX math notation ($inline$ & $$display$$), GFM tables, and syntax-highlighted code blocks with 1-click copy.

---

## 🏗️ Project Architecture

```
Nexus AI/
├── backend/
│   ├── config/          # Database (MongoDB) & Gemini AI configuration
│   ├── controllers/     # Auth, Chat, Message & Doubt controllers
│   ├── middlewares/     # JWT authentication middleware
│   ├── model/           # User, Chat, and Message Mongoose schemas
│   ├── routes/          # API route definitions
│   ├── service/         # Gemini AI failover service & summarizer
│   ├── utils/           # Dynamic tutor prompt engine & document parser
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/  # ChatArea, DoubtSidebar, TutorKnobsModal, etc.
│   │   ├── context/     # Auth context & session management
│   │   ├── utils/       # Resilient lesson, quiz & markdown parser
│   │   ├── api.js       # Axios client & endpoints
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── package.json         # Root workspace scripts
```

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas URI)
- [Google Gemini API Key](https://aistudio.google.com/)

### 2. Environment Setup
Create a `.env` file inside `backend/` using `backend/.env.example`:
```env
PORT=3000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
DEFAULT_AI_MODEL=gemini-3.5-flash
```

### 3. Installation & Running

From the root project directory:

```bash
# Install both backend and frontend dependencies
npm run install:all
```

To run and verify the workspace:

```bash
# Start backend server (Port 3000)
npm run server

# Start frontend development server (Port 5173)
npm run client

# Build and lint frontend
npm run build
npm run lint

# Run unit tests
npm test --prefix backend
node --test frontend/src/utils/lessonParser.test.js
```

---

## 📡 API Endpoints

| Area | Method & Path | Description |
| :--- | :--- | :--- |
| **Health** | `GET /health` | Server health, uptime, and timestamp |
| **Auth** | `POST /user/signup` | Register a new user account |
| **Auth** | `POST /user/login` | Log in and issue JWT cookie |
| **Auth** | `POST /user/logout` | Clear authentication cookie |
| **Auth** | `GET /user/profile` | Fetch authenticated user profile |
| **Auth** | `DELETE /user/delete` | Delete authenticated user account |
| **Sessions** | `POST /chat/createChat` | Create a new learning session |
| **Sessions** | `POST /chat/upload-document` | Create a session from PDF/PPTX/DOCX/TXT (max 15MB) |
| **Sessions** | `GET /chat/getRecentChat` | List recent learning sessions |
| **Sessions** | `GET /chat/:chatId` | Get a single session |
| **Sessions** | `PATCH /chat/:chatId/knobs` | Update tutor knobs for a session |
| **Sessions** | `DELETE /chat/:chatId` | Delete a learning session |
| **Lessons** | `GET /msg/:chatId` | Fetch messages for a session |
| **Lessons** | `POST /msg/:chatId` | Generate next lesson milestone / response |
| **Doubts** | `POST /msg/doubt/:chatId` | Ask a contextual doubt in the copilot |
| **Doubts** | `GET /msg/doubt/:chatId` | Retrieve session doubts |

---

## ⌨️ Keyboard Shortcuts

- `Ctrl + B` / `Cmd + B`: Toggle the sessions sidebar (when not typing in an input)

---

## 🛡️ License
ISC License
