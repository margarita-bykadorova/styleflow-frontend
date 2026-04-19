import React from "react";
import Modal from "react-modal";
import Editor from "@monaco-editor/react";
import { scanHtml } from "../utils/htmlImport";

function ImportHtmlModal({ isOpen, onClose }) {
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [mode, setMode] = React.useState(null);
  const [html, setHtml] = React.useState("");
  const [scanResult, setScanResult] = React.useState(null);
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
    setScanResult(null);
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

  function handleScan() {
    if (!html.trim()) {
      setError("Nothing to scan");
      return;
    }

    const result = scanHtml(html);
    setScanResult(result);
    console.log(result);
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
            {scanResult
              ? (<pre>{JSON.stringify(scanResult, null, 2)}</pre>)
              : (<p>No scan results yet.</p>)
            }
          </div>

          <div className="modal-actions">
            <button type="button" onClick={handleBack}>
              Back
            </button>

            <button type="button" onClick={handleScan}>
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
