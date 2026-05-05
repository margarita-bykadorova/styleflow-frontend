import "./ExportPage.css";
import React from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getPreview } from "../../api";
import ExportSidebar from "./ExportSidebar";
import CodePreview from "./CodePreview";

export default function ExportPage() {
  const { authRequest } = React.useContext(AuthContext);
  const { id } = useParams();
  const [preview, setPreview] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [mode, setMode] = React.useState("css");

  React.useEffect(() => {
    setLoading(true);
    setError(null);
    setPreview(null);

    async function loadPreview() {
      const result = await authRequest((token) => getPreview(id, token));

      if (result.error || !result.data) {
        setError("failed");
        setLoading(false);
        return;
      }

      setPreview(result.data);
      setError(null);
      setLoading(false);
    }

    loadPreview();
  }, [id, authRequest]);

  const code = preview ? preview[mode] : "";

  return (
    <div className="export-page">
      {loading && <p className="export-state">Loading preview...</p>}
      {error && <p className="export-state">Something went wrong. Please try again.</p>}

      {preview && (
        <>
          <ExportSidebar
            pageId={id}
            mode={mode}
            setMode={setMode}
            code={code}
          />

          <main className="export-main">
            <div className="code-window">
              <div className="code-window-header">
                <span className="code-window-title">{preview.name}</span>
              </div>
              <CodePreview mode={mode} code={code} />
            </div>
          </main>
        </>
      )}
    </div>
  );
}
