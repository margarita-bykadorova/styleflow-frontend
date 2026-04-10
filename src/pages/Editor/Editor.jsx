import "./Editor.css";
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import StructurePanel from "./structure/StructurePanel";
import CanvasPanel from "./canvas/CanvasPanel";
import PropertiesPanel from "./properties/PropertiesPanel";
import EditorContextProvider, { EditorContext } from "./EditorContext";
import NotFound from "../NotFound/NotFound";

export default function Editor() {
  const { id } = useParams();

  return (
    <EditorContextProvider pageId={id}>
      <EditorContent />
    </EditorContextProvider>
  );
}

function EditorContent() {
  const { page, loading, error, handleSavePage } = React.useContext(EditorContext);
  const navigate = useNavigate();
  const [status, setStatus] = React.useState("idle");

  if (loading) return <p>Loading page…</p>;
  if (error === "not_found") return <NotFound />;
  if (error) return <p>Error: {error}</p>;
  if (!page) return <NotFound />;

  async function handleSave() {
    setStatus("saving");

    const ok = await handleSavePage();

    if (ok) {
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    } else {
      setStatus("error");
    }
  }

  async function handleExport() {
    const ok = await handleSavePage();
    if (ok) {
      navigate(`/pages/${page.id}/export`);
    }
  }

  return (
    <div className="editor-page">
      <div className="editor-topbar">
        <h2>{page.name}</h2>

        <div className="editor-actions">
          <button onClick={handleSave}>
            {status === "idle" && "Save page"}
            {status === "saving" && "Saving…"}
            {status === "saved" && "Saved ✓"}
            {status === "error" && "Failed"}
          </button>

          <button onClick={handleExport}>
            Export code
          </button>
        </div>
      </div>
      <div className="editor-screen">
        <StructurePanel />
        <CanvasPanel />
        <PropertiesPanel />
      </div>
    </div>
  );
}
