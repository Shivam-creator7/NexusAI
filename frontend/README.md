# Nexus AI Frontend

React + Vite client for the **Nexus AI** adaptive tutor studio.

## Scripts

Run from `frontend/`:

- `npm run dev` — Start the Vite development server
- `npm run build` — Create a production bundle in `dist/`
- `npm run lint` — Lint source files with `oxlint`
- `npm run preview` — Preview the production build locally

## Structure

- `src/components/` — UI views and modals (`ChatArea.jsx`, `DoubtSidebar.jsx`, `InteractiveQuizCard.jsx`, `MarkdownRenderer.jsx`, `TutorKnobsModal.jsx`, `Sidebar.jsx`, `AuthLandingView.jsx`, `AuthModal.jsx`, `ProfileModal.jsx`, `SuggestedDoubts.jsx`)
- `src/context/AuthContext.jsx` — Authentication state and session management
- `src/utils/lessonParser.js` — Parser for extracting `:::quiz` and `:::doubts` blocks from lesson markdown
- `src/api.js` — Axios HTTP client and backend API helpers
- `src/App.jsx` — Root application shell and workspace state
