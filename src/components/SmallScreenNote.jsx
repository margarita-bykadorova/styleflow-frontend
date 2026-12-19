import React from "react";
import "./SmallScreenNote.css";

// Mouse/trackpad = a desktop window that's just narrow, so suggest widening instead of copying the link
const IS_DESKTOP_POINTER = window.matchMedia("(pointer: fine)").matches;

export default function SmallScreenNote({ title, text, desktopText, icon, className = "" }) {
  const [status, setStatus] = React.useState("idle"); // idle | copied | failed
  const url = window.location.origin;

  React.useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className={`small-screen-note ${className}`}>
      {icon && <span className="material-symbols-outlined small-screen-note-icon">{icon}</span>}
      {title && <h3>{title}</h3>}
      <p>{IS_DESKTOP_POINTER && desktopText ? desktopText : text}</p>
      {!(IS_DESKTOP_POINTER && desktopText) && (
        <button type="button" className="btn-secondary" onClick={handleCopy}>
          {status === "copied" ? "Link copied" : "Copy link"}
        </button>
      )}
      {status === "failed" && <code className="small-screen-note-url">{url}</code>}
    </div>
  );
}
