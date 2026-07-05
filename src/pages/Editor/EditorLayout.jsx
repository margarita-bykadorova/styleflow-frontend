import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import AiAssistantModal from "./components/AiAssistantModal";

export default function EditorLayout() {
  const [showAi, setShowAi] = React.useState(false);

  return (
    <div className="site-wrapper">
      <Header
        variant="editor"
        onOpenAi={() => setShowAi(true)}
      />

      <main className="app-main">
        <Outlet />
      </main>

      {showAi && (
        <AiAssistantModal
          onClose={() => setShowAi(false)}
        />
      )}
    </div>
  );
}
