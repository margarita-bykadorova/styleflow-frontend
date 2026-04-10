import "./ExportPage.css";
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { getPreview } from "../../api";
import ExportPanel from "./ExportPanel";

export default function ExportPage() {
  const { authRequest } = React.useContext(AuthContext)
  const { id } = useParams();
  const navigate = useNavigate();
  const [preview, setPreview] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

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

  return (
    <div className="export-page">
      <div className="export-topbar">
        <button
          className="back-button"
          onClick={() => navigate(`/pages/${id}`)}
        >
          ← Back to editing
        </button>

        {preview && <h2>{preview.name}</h2>}
      </div>

      {loading && <p>Loading preview...</p>}
      {error && <p>Something went wrong. Please try again.</p>}
      {preview && <ExportPanel pageId={id} preview={preview} />}
    </div>
  );
}
