import React from "react";
import Modal from "react-modal";
import { scanHtml, cleanHtml, buildEditorData } from "../utils/htmlImport";
import { EditorContext } from "../EditorContext";
import { ThemeContext } from "../../../context/ThemeContext";

function loadMonacoEditor() {
  return import("@monaco-editor/react");
}

const MonacoEditor = React.lazy(loadMonacoEditor);

function ImportHtmlModal({ isOpen, onClose }) {
  const { page, setPage } = React.useContext(EditorContext)
  const { theme } = React.useContext(ThemeContext)
  const [error, setError] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [mode, setMode] = React.useState(null);
  const [html, setHtml] = React.useState("");
  const [confirmImportMode, setConfirmImportMode] = React.useState(false);
  const [scanResult, setScanResult] = React.useState(null);
  const fileInputRef = React.useRef(null);
  const editorRef = React.useRef(null);
  const monacoRef = React.useRef(null);

  React.useEffect(() => {
    if (isOpen) {
      loadMonacoEditor();
    }
  }, [isOpen]);

  function handleEditorMount(editor, monaco) {
    editorRef.current = editor;
    monacoRef.current = monaco;
  }

  function clearMarkers() {
    const editor = editorRef.current;
    const monaco = monacoRef.current;
    const model = editor?.getModel();

    if (!editor || !monaco || !model) return;

    monaco.editor.setModelMarkers(model, "html-scan", []);
  }

  function handleCancel() {
    clearMarkers();
    setError("");
    setIsLoading(false);
    setMode(null);
    setHtml("");
    setScanResult(null);
    setConfirmImportMode(false);
    onClose();
  }

  function handleBack() {
    clearMarkers();
    setMode(null);
    setScanResult(null);
    setConfirmImportMode(false);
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
    setError("");

    const editor = editorRef.current;
    const monaco = monacoRef.current;
    const model = editor?.getModel();

    if (!editor || !monaco || !model) return;

    const markers = result.markers.map((marker) => ({
      ...marker,
      severity:
        marker.severity === "error"
          ? monaco.MarkerSeverity.Error
          : monaco.MarkerSeverity.Warning,
    }));

    monaco.editor.setModelMarkers(model, "html-scan", markers);
  }

  function handleCleanHtml() {
    if (!html.trim()) {
      setError("Nothing to clean");
      return;
    }

    const cleaned = cleanHtml(html);
    setHtml(cleaned);
    setScanResult(null);
    clearMarkers();
    setError("");
  }

  function handleReplace() {
    const cleanedHtml = cleanHtml(html);
    const importedData = buildEditorData(cleanedHtml, { mode: "replace" });

    setPage(prev => ({
      ...prev,
      data: importedData,
    }));

    handleCancel();
  }

  function handleAdd() {
    const cleanedHtml = cleanHtml(html);
    const importedData = buildEditorData(cleanedHtml, {
      mode: "add",
      existingChildren: page?.data?.children ?? [],
    });

    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        children: [
          ...(prev.data?.children ?? []),
          ...importedData.children,
        ],
      },
    }));

    handleCancel();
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
            <div className="modal-actions-center">
              <button type="button" className="btn-secondary" disabled={isLoading} onClick={handlePaste}>
                {isLoading ? "Opening..." : "Paste"}
              </button>

              <button type="button" className="btn-primary" disabled={isLoading} onClick={() => fileInputRef.current?.click()}>
                {isLoading ? "Uploading..." : "Upload"}
              </button>

              <input
                type="file"
                accept=".html,.htm"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleFileChange}
              />
            </div>

            <button type="button" className="btn-neutral" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {mode !== null && (
        <div className="import-html-editor-body">
          <div className="html-editor-container">
            <div className="html-editor-body">
              <React.Suspense fallback={<div className="html-editor-loading">Loading editor…</div>}>
                <MonacoEditor
                  defaultLanguage="html"
                  theme={theme === "light" ? "light" : "vs-dark"}
                  value={html}
                  onMount={handleEditorMount}
                  onChange={(value) => setHtml(value ?? "")}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    wordWrap: "on",
                    automaticLayout: true,
                  }}
                />
              </React.Suspense>
            </div>

            <div className="import-html-warnings">
              {!scanResult ? (
                <p>No scan results yet.</p>
              ) : (
                <>
                  {scanResult.unsupported.length > 0 && (
                    <div>
                      <p className="warnings-title">Unsupported tags (will be removed)</p>
                      <ul>
                        {scanResult.unsupported.map(tag => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scanResult.ignored.length > 0 && (
                    <div>
                      <p className="warnings-title">Inline tags (will be flattened)</p>
                      <ul>
                        {scanResult.ignored.map(tag => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scanResult.structureWarnings.length > 0 && (
                    <div>
                      <p className="warnings-title">Structure issues</p>
                      <ul>
                        {scanResult.structureWarnings.map((msg, index) => (
                          <li key={index}>{msg}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scanResult.unsupported.length === 0 &&
                    scanResult.ignored.length === 0 &&
                    scanResult.structureWarnings.length === 0 && (
                      <p>No issues found.</p>
                    )}
                </>
              )}
            </div>
          </div>

          <div className="modal-actions">
            {!confirmImportMode && (
              <>
                <button type="button" className="btn-neutral" onClick={handleBack}>
                  Back
                </button>

                <div className="modal-actions-center">
                  <button type="button" className="btn-secondary" onClick={handleScan}>
                    Scan
                  </button>

                  <button type="button" className="btn-secondary" onClick={handleCleanHtml}>
                    Clean HTML
                  </button>

                  <button
                    type="button"
                    className="btn-primary"
                    disabled={!html.trim()}
                    onClick={() => setConfirmImportMode(true)}
                  >
                    Import
                  </button>
                </div>

                <button type="button" className="btn-neutral" onClick={handleCancel}>
                  Cancel
                </button>
              </>
            )}

            {confirmImportMode && (
              <>
                <button type="button" className="btn-neutral" onClick={() => setConfirmImportMode(false)}>
                  Back
                </button>

                <div className="modal-actions-center">
                  <button type="button" className="btn-secondary" onClick={handleReplace}>
                    Replace page
                  </button>

                  <button type="button" className="btn-primary" onClick={handleAdd}>
                    Add to page
                  </button>
                </div>

                <button type="button" className="btn-neutral" onClick={handleCancel}>
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ImportHtmlModal
