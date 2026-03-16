import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPreview, downloadExport } from "../../api";
import Prism from "prismjs";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
import "prismjs/plugins/line-numbers/prism-line-numbers";
import "prismjs/plugins/line-numbers/prism-line-numbers.css";
import "prismjs/themes/prism-tomorrow.css";

const MODES = ["css", "html", "tw"];

export default function ExportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [preview, setPreview] = React.useState(null)
  const [mode, setMode] = React.useState("css");
  const [copied, setCopied] = React.useState(false)
  const [downloading, setDownloading] = React.useState(false)

  React.useEffect(() => {
    async function loadPreview() {
      const data = await getPreview(id)
      if (!data) return
      setPreview(data)
    }
    loadPreview()
  }, [id])

  React.useEffect(() => {
    Prism.highlightAll();
  }, [mode, preview]);

  if (!preview) return null;

  async function handleCopy() {
    await navigator.clipboard.writeText(preview[mode])
    setCopied(true)

    setTimeout(() => setCopied(false), 1500)
  }

  async function handleDownload() {
    try {
      setDownloading(true)
      const { blob, fileName } = await downloadExport(id, mode)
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
        <h2>{preview.name}</h2>
      </div>

      <div className="export-panel">
        <div className="export-tabs">
          {MODES.map(modeName => (
            <button
              key={modeName}
              className={mode === modeName ? "active" : ""}
              onClick={() => setMode(modeName)}
            >
              {modeName.toUpperCase()}
            </button>
          ))}
        </div>

        <pre className={`code-field line-numbers language-${mode === "css" ? "css" : "markup"}`}>
          <code className={`language-${mode === "css" ? "css" : "markup"}`}>
            {preview[mode]}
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
