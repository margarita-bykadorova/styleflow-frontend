import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "../components/Header";
import SmallScreenNote from "../components/SmallScreenNote";

// Must match the 1023.98/1024px breakpoint in SmallScreenNote.css
const WIDE = "(min-width: 1024px)";
// Comma = OR: wide enough for the editor, or a mouse/trackpad (a narrowed desktop window)
const WIDE_OR_DESKTOP = `${WIDE}, (pointer: fine)`;

// Checked on entry only. Widening the window mounts the app; narrowing it later never
// unmounts it, so pending autosave and AI sessions are safe.
// editor: needs the full width everywhere. Other pages are blocked only on small touch devices.
// withHeader: for routes outside Layout (the editor), so the note page still has the navbar
export default function DesktopOnlyRoute({ editor = false, withHeader = false }) {
  const query = editor ? WIDE : WIDE_OR_DESKTOP;
  const [allowed, setAllowed] = React.useState(() => window.matchMedia(query).matches);

  React.useEffect(() => {
    if (allowed) return;
    const media = window.matchMedia(query);
    const handleChange = (e) => { if (e.matches) setAllowed(true); };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [allowed, query]);

  if (allowed) return <Outlet />;

  const note = (
    <div className="small-screen-page">
      <SmallScreenNote
        className="small-screen-note--card"
        icon="desktop_windows"
        title="Creativity needs space."
        text="StyleFlow is designed for larger screens. Open it on your computer to start building."
        desktopText="StyleFlow is designed for larger screens. Make your browser window wider to start building."
      />
      <Link to="/" className="small-screen-page-home">Back to home</Link>
    </div>
  );

  if (!withHeader) return note;

  return (
    <div className="site-wrapper">
      <Header />
      <main className="app-main">{note}</main>
    </div>
  );
}
