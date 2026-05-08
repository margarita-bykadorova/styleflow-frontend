import React from "react";
import { AuthContext } from "../../context/AuthContext";
import { downloadExport } from "../../api";

export default function ExportActions({ pageId, mode, code }) {
  const [copied, setCopied] = React.useState(false)
  const [downloading, setDownloading] = React.useState(false)
  const [error, setError] = React.useState("")
  const { authRequest } = React.useContext(AuthContext)

  React.useEffect(() => {
    setCopied(false)
  }, [mode])

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)

    setTimeout(() => setCopied(false), 1500)
  }

  async function handleDownload() {
    try {
      setDownloading(true)
      setError("")

      const result = await authRequest((token) => downloadExport(pageId, mode, token));

      if (result.error || !result.data) {
        setError(result.error?.message || "Download failed");
        return;
      }

      const { blob, fileName } = result.data;

      const link = document.createElement("a")
      link.href = URL.createObjectURL(blob)
      link.download = fileName
      link.click()

      URL.revokeObjectURL(link.href)

    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="export-actions">
      <p className="export-format-label">Export</p>
      <button className="btn-secondary" onClick={handleCopy} disabled={copied}>
        {copied ? "Copied!" : "Copy"}
      </button>

      <button className="btn-primary" onClick={handleDownload} disabled={downloading}>
        {downloading ? "Downloading..." : "Download"}
      </button>

      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
