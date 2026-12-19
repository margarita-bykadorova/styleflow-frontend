import "./Editor.css";
import React from "react";
import { Navigate, useParams, useNavigate, useOutletContext } from "react-router-dom";
import AiAssistantModal from "./components/AiAssistantModal";
import StructurePanel from "./structure/StructurePanel";
import CanvasPanel from "./canvas/CanvasPanel";
import PropertiesPanel from "./properties/PropertiesPanel";
import EditorContextProvider, { EditorContext } from "./EditorContext";
import useResizablePanels from "./hooks/useResizablePanels";
import useAutosave from "./hooks/useAutosave";

export default function Editor() {
  const { id } = useParams();
  const {
    showAi,
    isAiMinimized,
    focusAiRequest,
    minimizeAi,
    restoreAi,
    closeAi,
  } = useOutletContext();

  return (
    <EditorContextProvider pageId={id}>
      <EditorContent
        showAi={showAi}
        isAiMinimized={isAiMinimized}
        focusAiRequest={focusAiRequest}
        minimizeAi={minimizeAi}
        restoreAi={restoreAi}
        closeAi={closeAi}
      />
    </EditorContextProvider>
  );
}

function EditorContent({
  showAi,
  isAiMinimized,
  focusAiRequest,
  minimizeAi,
  restoreAi,
  closeAi,
}) {
  const {
    originalPage,
    page,
    isAiSession,
    startAiSession,
    loading,
    error,
    handleSavePage,
    handleUploadThumbnail,
  } = React.useContext(EditorContext)

  const navigate = useNavigate();
  const { leftWidth, rightWidth, startResize } = useResizablePanels();
  const shadowCanvasRef = React.useRef(null);

  const { autosaveStatus, retryAutosave } = useAutosave(
    originalPage,
    handleSavePage,
    handleUploadThumbnail,
    shadowCanvasRef
  )

  React.useEffect(() => {
    if (showAi) {
      startAiSession()
    }
  }, [showAi, startAiSession])

  if (loading) return <p>Loading page…</p>;
  if (error === "not_found") return <Navigate to="/404" replace />;
  if (error) return <p>Error: {error}</p>;
  if (!page) return <Navigate to="/404" replace />;

  async function handleExport() {
    const ok = await handleSavePage();
    if (ok) {
      navigate(`/pages/${page.id}/export`);
    }
  }

  return (
    <>
      <div className="editor-page">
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

          <PropertiesPanel
            autosaveStatus={autosaveStatus}
            onRetryAutosave={retryAutosave}
            onExport={handleExport}
          />
        </div>
      </div>

      {showAi && isAiSession && (
        <AiAssistantModal
          isMinimized={isAiMinimized}
          focusAiRequest={focusAiRequest}
          onMinimize={minimizeAi}
          onRestore={restoreAi}
          onClose={closeAi}
        />
      )}
    </>
  );
}
