import React from "react";
import { downloadExport } from "../../api";

export default function ExportActions({ pageId, mode, code }) {
  const [copied, setCopied] = React.useState(false)
  const [downloading, setDownloading] = React.useState(false)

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
      const { blob, fileName } = await downloadExport(pageId, mode)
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
    <div className="export-actions">
      <button onClick={handleCopy} disabled={copied}>
        {copied ? "Copied!" : "Copy"}
      </button>
      <button onClick={handleDownload} disabled={downloading}>
        {downloading ? "Downloading..." : "Download"}
      </button>
    </div>
  )
}
