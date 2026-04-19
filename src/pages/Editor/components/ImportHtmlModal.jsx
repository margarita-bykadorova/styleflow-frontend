import React from "react";
import Modal from "react-modal";
import Editor from "@monaco-editor/react";

function ImportHtmlModal({ isOpen, onClose }) {
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [mode, setMode] = React.useState(null);
  const [html, setHtml] = React.useState("");
  const fileInputRef = React.useRef(null);

  function handleCancel() {
    setError("");
    setIsLoading(false);
    setMode(null);
    setHtml("");
    onClose();
  }

  function handleBack() {
    setMode(null);
  }

  function handlePaste() {
    setHtml("")
    setMode("paste")
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setHtml(typeof reader.result === "string" ? reader.result : "");
      setMode("upload");
    };

    reader.onerror = () => {
      setError("Failed to read file");
    };

    reader.readAsText(file);

    event.target.value = "";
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
            <button type="button" disabled={isLoading} onClick={handlePaste}>
              {isLoading ? "Opening..." : "Paste"}
            </button>

            <button type="button" disabled={isLoading} onClick={() => fileInputRef.current?.click()}>
              {isLoading ? "Uploading..." : "Upload"}
            </button>

            <input
              type="file"
              accept=".html,.htm"
              ref={fileInputRef}
              style={{ display: "none" }}
              onChange={handleFileChange}
            />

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

          <div className="import-html-warnings">
            <p>No scan results yet.</p>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={handleBack}>
              Back
            </button>

            <button type="button">
              Scan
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
