import React from "react";
import { Link, Outlet } from "react-router-dom";
import Header from "../components/Header";
import SmallScreenNote from "../components/SmallScreenNote";

// Must match the 1023.98/1024px breakpoint in SmallScreenNote.css
const APP_MIN_WIDTH = 1024;
const QUERY = `(min-width: ${APP_MIN_WIDTH}px)`;

// Checked on entry only. Growing the window lets the app in; shrinking it later never
// unmounts an open editor, so pending autosave and AI sessions are safe.
// withHeader: for routes outside Layout (the editor), so the note page still has the navbar
export default function DesktopOnlyRoute({ withHeader = false }) {
  const [allowed, setAllowed] = React.useState(() => window.matchMedia(QUERY).matches);

  React.useEffect(() => {
    if (allowed) return;
    const media = window.matchMedia(QUERY);
    const handleChange = (e) => { if (e.matches) setAllowed(true); };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [allowed]);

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
