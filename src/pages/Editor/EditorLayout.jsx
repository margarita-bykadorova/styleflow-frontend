import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../../components/Header";

export default function EditorLayout() {
  const [showAi, setShowAi] = React.useState(false);
  const [isAiMinimized, setIsAiMinimized] = React.useState(false);
  const [focusAiRequest, setFocusAiRequest] = React.useState(0);

  function handleOpenAi() {
    setShowAi(true);
    setIsAiMinimized(false);
    setFocusAiRequest((prev) => prev + 1);
  }

  function handleCloseAi() {
    setShowAi(false);
    setIsAiMinimized(false);
  }

  return (
    <div className="site-wrapper">
      <Header
        variant="editor"
        onOpenAi={handleOpenAi}
      />

      <main className="app-main editor-main">
        <Outlet
          context={{
            showAi,
            isAiMinimized,
            focusAiRequest,
            minimizeAi: () => setIsAiMinimized(true),
            restoreAi: () => setIsAiMinimized(false),
            closeAi: handleCloseAi,
          }}
        />
      </main>
    </div>
  );
}
