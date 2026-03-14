import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPage } from "../../api";
import { buildCss, buildHtml } from "./exportBuilder";
import Prism from "prismjs";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
import "prismjs/plugins/line-numbers/prism-line-numbers";
import "prismjs/plugins/line-numbers/prism-line-numbers.css";
import "prismjs/themes/prism-tomorrow.css";

const BASE_URL = import.meta.env.VITE_API_URL;
const MODES = ["CSS", "HTML", "TW"];

export default function ExportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [page, setPage] = React.useState(null);
  const [mode, setMode] = React.useState("CSS");
  const [copied, setCopied] = React.useState(false)
  const [downloading, setDownloading] = React.useState(false)

  React.useEffect(() => {
    async function loadPage() {
      const data = await getPage(id);
      if (!data) return;
      setPage(data);
    }
    loadPage();
  }, [id]);

  const builders = {
    CSS: buildCss,
    HTML: buildHtml
  };

  const code = page ? builders[mode]?.(page) ?? "" : "";

  React.useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  if (!page) return null;

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)

    setTimeout(() => setCopied(false), 1500)
  }

  async function handleDownload() {
    const exportMode = mode.toLowerCase()
    const url = `${BASE_URL}/pages/${id}/export/${exportMode}`

    try {
      setDownloading(true)

      const response = await fetch(url)
      const blob = await response.blob()
      const fileName = response.headers
        .get("Content-Disposition")
        .match(/filename="(.+)"/)[1]

      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = fileName
      link.click()

      URL.revokeObjectURL(link.href)
    } catch (err) {
      console.error("Download failed:", err)
    } finally {
      setDownloading(false)
    }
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

        <pre className={`code-field line-numbers language-${mode === "HTML" ? "markup" : "css"}`}>
          <code className={`language-${mode === "HTML" ? "markup" : "css"}`}>
            {code}
          </code>
        </pre>

        <div className="export-actions">
          <button onClick={handleCopy} disabled={copied}>
            {copied ? "Copied!" : "Copy"}
          </button>
          <button onClick={handleDownload} disabled={downloading}>
            {downloading ? "Downloading..." : "Download"}
          </button>
        </div>
      </div>
    </div>
  );
}
