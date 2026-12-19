# StyleFlow — Frontend

A visual page editor for developers. Build an HTML layout as a tree or import existing HTML, style it with visual controls or an AI assistant, preview every change live on the canvas, and export clean CSS, HTML or Tailwind HTML.

**Live demo:** https://styleflow-ai.vercel.app (click *Try demo*, no sign-up needed)

This repo is the React client. The API lives in **[StyleFlow — Backend](https://github.com/margarita-bykadorova/styleflow-backend)**.

![StyleFlow editor](screenshots/editor.webp)

---

## Features

- **Page dashboard** — create, delete, search and sort pages (by name, created or last edited), with auto-generated thumbnails.
- **Three-panel editor** — structure tree, live canvas and properties panel; resizable panels and desktop / tablet / mobile preview.
- **Drag-and-drop structure** — reorder and nest sections and elements; nesting rules are enforced (e.g. a section can't be dropped into its own descendants).
- **Visual style controls** — layout and flex, spacing, size, typography, colors, borders, radius, shadow, opacity, aspect ratio, object-fit / position, image upload.
- **HTML import** — paste HTML into a Monaco editor; unsupported tags and invalid nesting are flagged inline before import. Replace the page or add to it.
- **AI assistant** — chat-based style and layout suggestions, previewed live on the canvas, each accepted or rejected individually, all in a sandbox copy of the page until it's saved or discarded.
- **Autosave** — debounced save with status indicator and retry on failure.
- **Export** — CSS, HTML or Tailwind HTML with syntax highlighting; copy to clipboard or download.
- **Demo mode** — *Try demo* starts a private, temporary session with example pages, no sign-up required. A *Demo* chip in the header marks the session, and *Exit demo* ends it.
- **Desktop only** — the editor needs a large screen; smaller screens get a note to open StyleFlow on a computer.
- **Dark (default) and light theme.**

<table>
  <tr>
    <th width="33%">Dashboard</th>
    <th width="33%">HTML import</th>
    <th width="33%">AI assistant</th>
  </tr>
  <tr>
    <td><img src="screenshots/dashboard.webp" alt="Page dashboard" width="100%"></td>
    <td><img src="screenshots/html-import.webp" alt="HTML import with inline markers" width="100%"></td>
    <td><img src="screenshots/ai-assistant.webp" alt="AI assistant previewing a suggestion" width="100%"></td>
  </tr>
</table>

## Technical highlights

- **One JSON tree drives everything** — the canvas and export read from a shared node model, while visual editing, HTML import and AI suggestions update it.
- **Shadow DOM canvas** — the live preview renders through a React portal into a shadow root, isolating the page being designed from the editor's own CSS.
- **Isolated AI sessions** — AI edits apply to a cloned page with a pre-suggestion snapshot, so every suggestion can be previewed live and rejected without touching the original page.
- **Three-stage HTML import** — parse5-based scan → clean → build pipeline that reports exact line/column markers in Monaco before converting HTML into the editor's node model.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React 19, Vite 7, React Router 7 |
| Editor | @dnd-kit (drag and drop), Monaco Editor (HTML import), parse5 (HTML parsing) |
| Export & preview | Prism.js (syntax highlighting), html-to-image (thumbnails) |
| Styling | Plain CSS, no CSS framework |
| Tooling | ESLint |
| Hosting | Vercel |

## Architecture

```
src/
├── api.js                 # fetch wrapper returning { data, error }, all API calls
├── components/            # Header, Layout, CreatePageModal, SmallScreenNote
├── context/               # AuthContext (tokens, refresh), ThemeContext
├── hooks/                 # useLocalStorage
├── routes/                # ProtectedRoute / PublicRoute / DesktopOnlyRoute
├── utils/                 # relative time formatting
└── pages/
    ├── Home/              # landing page, click-to-play demo videos
    ├── Authentication/    # login, signup, demo button
    ├── Dashboard/         # page list, search, sort
    ├── Editor/
    │   ├── EditorContext.jsx   # page state, selection, node CRUD, AI session
    │   ├── structure/          # tree view + drag and drop
    │   ├── canvas/             # Shadow DOM live preview
    │   ├── properties/         # properties panel
    │   ├── controls/           # individual CSS controls
    │   ├── components/         # AI assistant, HTML import modals
    │   ├── hooks/              # autosave, resizable panels, floating modal
    │   └── utils/              # tree ops, drag logic, nesting rules, HTML import, AI patches
    ├── Export/            # code preview + download
    └── NotFound/
```

**Data model**

- **Page:** a JSON tree in `page.data.children`.
- **Sections:** containers (`div`, `section`, `nav`, `header`, …) with `children`.
- **Elements:** leaves (`h1`–`h6`, `p`, `a`, `img`, `button`, `input`, …) with `content` and `attrs`.
- **Styles:** stored per class name in `page.data.classStyles`, not on individual nodes, so elements sharing a class share its styles. Each property is stored twice (as a CSS value and a Tailwind token), so the same design exports as plain CSS or Tailwind HTML.

**Key decisions**

- **Immutable tree helpers.** All tree changes go through pure functions (`insertNodeAt`, `removeNode`, `updateNode`); state lives in a single `EditorContext`.
- **One edit path for normal and AI mode.** `setActivePage` routes edits to either the original page or the AI sandbox, so style controls don't need to know which one is active.
- **AI session details.** The sandbox is a `structuredClone` of the page. *Reject* restores the pre-suggestion snapshot and adds a hidden message telling the model not to repeat the change. Nothing is persisted until *Save & close*.
- **Autosave.** Saves 2 s after the last change, uploading a fresh canvas thumbnail first. It skips the initial page load and only watches the original page, so AI sandbox edits are never autosaved. A ref holds the latest save function, so the debounce timer never uses a stale closure.
- **Token refresh.** `authRequest` retries a request after a 401, sharing a single in-flight refresh across concurrent requests.
- **Demo state from the server.** The demo flag comes back with every login, signup and token refresh and is saved next to the token, so the header stays correct after a reload and clears when the session ends.
- **Desktop-only guard.** `DesktopOnlyRoute` checks the screen when an app page is entered, before any auth redirect or data fetch. The editor needs a 1024px-wide window; other pages are blocked only on smaller touch devices, so a narrowed desktop window can still use the dashboard and export. If the window is widened, it mounts the app without a reload; if it's narrowed later, the app stays mounted, so a pending autosave or an open AI session is never lost.

## Local setup

Requires Node.js 20.19+ and a running instance of the [backend](https://github.com/margarita-bykadorova/styleflow-backend).

```bash
git clone https://github.com/margarita-bykadorova/styleflow-frontend.git
cd styleflow-frontend
npm install
cp .env.example .env   # set VITE_API_URL
npm run dev
```

### Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, e.g. `http://localhost:3000` |

### Scripts

```bash
npm run dev       # start Vite dev server
npm run build     # production build
npm run preview   # preview production build
npm run lint      # ESLint
```

## Related

- **Backend:** https://github.com/margarita-bykadorova/styleflow-backend

## Author

Margarita Bykadorova — [GitHub](https://github.com/margarita-bykadorova) · [LinkedIn](https://www.linkedin.com/in/margarita-bykadorova/)
