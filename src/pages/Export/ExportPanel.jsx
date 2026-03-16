import React from "react";
import CodePreview from "./CodePreview";
import ExportTabs from "./ExportTabs";
import ExportActions from "./ExportActions";

export default function ExportPanel({ pageId, preview }) {
  const [mode, setMode] = React.useState("css");
  const code = preview[mode]

  return (
    <div className="export-panel">
      <ExportTabs mode={mode} setMode={setMode} />
      <CodePreview mode={mode} code={code} />
      <ExportActions pageId={pageId} mode={mode} code={code} />
    </div>
  )
}
