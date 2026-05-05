import React from "react";
import { useNavigate } from "react-router-dom";
import ExportTabs from "./ExportTabs";
import ExportActions from "./ExportActions";

export default function ExportSidebar({ pageId, mode, setMode, code }) {
  const navigate = useNavigate();

  return (
    <aside className="export-sidebar">
      <button
        className="export-back-btn"
        onClick={() => navigate(`/pages/${pageId}`)}
      >
        ← Back to editing
      </button>

      <div className="export-format-section">
        <p className="export-format-label">Export format</p>
        <ExportTabs mode={mode} setMode={setMode} />
      </div>

      <ExportActions pageId={pageId} mode={mode} code={code} />
    </aside>
  );
}
