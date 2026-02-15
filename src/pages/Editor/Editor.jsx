import React from "react";
import { useParams } from "react-router-dom";
import StructurePanel from "./StructurePanel";
import CanvasPanel from "./CanvasPanel";
import PropertiesPanel from "./PropertiesPanel";
import EditorContextProvider, { EditorContext } from "./EditorContext";

export default function Editor() {
  const { id } = useParams();

  return (
    <EditorContextProvider pageId={id}>
      <EditorContent />
    </EditorContextProvider>
  );
}

function EditorContent() {
  const { page } = React.useContext(EditorContext);

  if (!page) return <p>Loading page…</p>;

  return (
    <div className="editor-page">
      <div className="editor-topbar">
        <h2>{page.name}</h2>
      </div>
      <div className="editor-screen">
        <StructurePanel />
        <CanvasPanel />
        <PropertiesPanel />
      </div>
    </div>
  );
}