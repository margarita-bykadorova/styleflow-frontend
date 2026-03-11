import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPage } from "../../api";
import { buildCss, buildHtml } from "./exportBuilder";
const MODES = ["CSS", "HTML", "TW"];

export default function ExportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [page, setPage] = React.useState(null);
  const [mode, setMode] = React.useState("CSS");
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    async function loadPage() {
      const data = await getPage(id);
      if (!data) return;
      setPage(data);
    }
    loadPage();
  }, [id]);

  if (!page) return null;

  const builders = {
    CSS: buildCss,
    HTML: buildHtml
  };

  const code = builders[mode]?.(page) ?? "";

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)

    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="export-page">
      <div className="export-topbar">
        <button
          className="back-button"
          onClick={() => navigate(`/pages/${id}`)}
        >
          ← Back to editing
        </button>
        <h2>{page.name}</h2>
      </div>

      <div className="export-panel">
        <div className="export-tabs">
          {MODES.map(modeName => (
            <button
              key={modeName}
              className={mode === modeName ? "active" : ""}
              onClick={() => setMode(modeName)}
            >
              {modeName}
            </button>
          ))}
        </div>

        <pre className="code-field">{code}</pre>

        <div className="export-actions">
          <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
          <button>Download</button>
        </div>
      </div>
    </div>
  );
}
