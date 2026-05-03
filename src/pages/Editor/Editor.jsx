import "./Editor.css";
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import StructurePanel from "./structure/StructurePanel";
import CanvasPanel from "./canvas/CanvasPanel";
import PropertiesPanel from "./properties/PropertiesPanel";
import EditorContextProvider, { EditorContext } from "./EditorContext";
import NotFound from "../NotFound/NotFound";
import useResizablePanels from "./hooks/useResizablePanels";
import { captureThumbnail } from "./utils/captureThumbnail";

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
  const { leftWidth, rightWidth, startResize } = useResizablePanels();
  const shadowCanvasRef = React.useRef(null);

  if (loading) return <p>Loading page…</p>;
  if (error === "not_found") return <NotFound />;
  if (error) return <p>Error: {error}</p>;
  if (!page) return <NotFound />;

  async function handleSave() {
    setStatus("saving");

    const newThumbnail = await captureThumbnail(shadowCanvasRef);
    const thumbnail = newThumbnail ?? page.thumbnail;
    const ok = await handleSavePage(thumbnail);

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
          <button onClick={handleSave} disabled={status === "saving"}>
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

      <div
        className="editor-screen"
        style={{ gridTemplateColumns: `${leftWidth}px 0.25rem 1fr 0.25rem ${rightWidth}px` }}
      >
        <StructurePanel />

        <div
          className="resize-handle"
          onMouseDown={(event) => startResize(event, "left")}
          aria-hidden="true"
        />

        <CanvasPanel shadowCanvasRef={shadowCanvasRef} />

        <div
          className="resize-handle"
          onMouseDown={(event) => startResize(event, "right")}
          aria-hidden="true"
        />

        <PropertiesPanel />
      </div>
    </div>
  );
}
