import React from "react";
import Modal from "react-modal";
import Editor from "@monaco-editor/react";

function ImportHtmlModal({ isOpen, onClose }) {
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [mode, setMode] = React.useState(null);
  const [html, setHtml] = React.useState("");

  function handleCancel() {
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleCancel}
      className={`modal ${mode !== null ? "import-html-modal-editor" : "import-html-modal"}`}
      overlayClassName="modal-overlay"
      contentLabel="Import HTML"
    >
      {mode === null && (
        <div className="import-html-body">
          <h3>Paste HTML fragment or upload HTML file</h3>

          {error && <p className="modal-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" disabled={isLoading} onClick={() => setMode("paste")}>
              {isLoading ? "Opening..." : "Paste"}
            </button>
            <button type="button" disabled={isLoading} onClick={() => setMode("upload")}>
              {isLoading ? "Uploading..." : "Upload"}
            </button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {mode !== null && (
        <div className="import-html-editor-body">
          <div className="html-editor-body">
            <Editor
              defaultLanguage="html"
              value={html}
              onChange={(value) => setHtml(value ?? "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                wordWrap: "on",
                automaticLayout: true,
              }}
            />
          </div>

          <div className="modal-actions">
            <button type="button" onClick={() => setMode(null)}>
              Back
            </button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ImportHtmlModal
