import React from "react";
import { useParams } from "react-router-dom";
import { getPage } from "../../api";
import { buildCss, buildHtml } from "./exportBuilder";

export default function ExportPage() {
  const { id } = useParams();
  const [page, setPage] = React.useState(null);
  const [mode, setMode] = React.useState("css");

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

  return (
    <div className="export-page">
      <div className="export-topbar">
        <h2>{page.name}</h2>

        <div className="export-tabs">
          <button onClick={() => setMode("css")}>CSS</button>
          <button onClick={() => setMode("html")}>HTML</button>
        </div>
      </div>

      <pre className="code-field">{code}</pre>
    </div>
  );
}
