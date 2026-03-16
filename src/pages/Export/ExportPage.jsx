import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPreview } from "../../api";
import ExportPanel from "./ExportPanel";

export default function ExportPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [preview, setPreview] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadPreview() {
      try {
        const data = await getPreview(id);
        if (!data) return;
        setPreview(data);
      } catch (err) {
        console.error("Failed to load preview:", err)
      } finally {
        setLoading(false);
      }
    }
    loadPreview();
  }, [id]);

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

      {loading
        ? (<p>Loading preview...</p>)
        : (<ExportPanel pageId={id} preview={preview} />)
      }
    </div>
  );
}
