import React from "react";
import { useParams } from "react-router-dom";
import { getPage } from "../../api";
import { buildCss, buildHtml } from "./exportBuilder";

export default function ExportPage() {
  const { id } = useParams();
  const [page, setPage] = React.useState(null);
  const [mode, setMode] = React.useState("css");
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

  const code = mode === "css"
    ? buildCss(page)
    : buildHtml(page);

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)

    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="export-page">
      <div className="export-topbar">
        <h2>{page.name}</h2>

        <div className="export-tabs">
          <button onClick={() => setMode("css")}>CSS</button>
          <button onClick={() => setMode("html")}>HTML</button>
          <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
        </div>
      </div>

      <pre className="code-field">{code}</pre>
    </div>
  );
}
