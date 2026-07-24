import React from "react";
import useFloatingModal from "../hooks/useFloatingModal";
import { RESIZE_DIRECTIONS } from "../editorConstants";
import { getStyleSuggestion } from "../../../api";
import { EditorContext } from "../EditorContext"

export default function AiAssistantModal({ onClose }) {
  const { page, saveAiSession, discardAiSession } = React.useContext(EditorContext);
  const { modalRef, x, y, width, height, startDrag, startResize } = useFloatingModal();
  const [messages, setMessages] = React.useState([]);
  const [prompt, setPrompt] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const messagesEndRef = React.useRef(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  function addMessage(message) {
    setMessages((prev) => [...prev, message]);
  }

  async function handleSend(e) {
    e.preventDefault();

    const userMessage = prompt.trim();
    if (!userMessage) return;

    const conversationHistory = [
      ...messages,
      { role: "user", type: "message", message: userMessage },
    ];

    const apiMessages = conversationHistory.map((message) => ({
      role: message.role,
      content:
        message.type === "message"
          ? message.message
          : JSON.stringify({
            type: message.type,
            summary: message.suggestion.summary,
            followUp: message.suggestion.followUp,
            patch: message.suggestion.patch,
          }),
    }));

    setMessages(conversationHistory);
    setPrompt("");
    setIsLoading(true);

    try {
      const { data, error } = await getStyleSuggestion(
        apiMessages,
        page.data
      );

      if (error) {
        addMessage({
          role: "assistant",
          type: "message",
          message: "Something went wrong",
        });
        return;
      }

      addMessage({ role: "assistant", ...data.response });
    } finally {
      setIsLoading(false);
    }
  }

  function handleSaveAndClose() {
    saveAiSession()
    onClose()
  }

  function handleDiscardAndClose() {
    discardAiSession()
    onClose()
  }

  return (
    <div
      ref={modalRef}
      className="ai-modal"
      style={{ left: x, top: y, width, height }}
    >
      <div className="ai-modal-header" onMouseDown={startDrag}>
        <div className="ai-modal-title">
          <h2>AI Assistant</h2>
          <p>Ask for layout and style suggestions</p>
        </div>

        <button
          type="button"
          className="icon-btn"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={onClose}
          title="Close AI Assistant"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="ai-modal-body">
        {messages.length === 0 && (
          <div className="ai-empty-message">
            <p>A temporary version of your page has been created.</p>
            <p>AI suggestions and your manual edits won't affect the original page until you save them.</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`ai-message-row ai-message-row-${message.role}`}
          >
            <div className={`ai-message ai-message-${message.role}`}>
              {message.type === "message" && message.message}

              {message.type === "suggestion" && message.suggestion && (
                <>
                  <p>{message.suggestion.summary}</p>

                  <pre className="ai-message-patch">
                    {JSON.stringify(message.suggestion.patch, null, 2)}
                  </pre>

                  {message.suggestion.followUp && (
                    <p>{message.suggestion.followUp}</p>
                  )}
                </>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="ai-message-row ai-message-row-assistant">
            <div className="ai-message ai-message-assistant">
              Thinking...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form className="ai-modal-input-row" onSubmit={handleSend}>
        <input
          type="text"
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Ask AI to improve this design..."
          disabled={isLoading}
        />

        <button type="submit" className="btn-secondary" disabled={isLoading}>
          Send
        </button>
      </form>

      <div className="ai-modal-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={handleDiscardAndClose}
        >
          Discard & close
        </button>

        <button
          type="button"
          className="btn-primary"
          onClick={handleSaveAndClose}
        >
          Save & close
        </button>
      </div>

      {RESIZE_DIRECTIONS.map((direction) => (
        <div
          key={direction}
          className={`ai-modal-resize ai-modal-resize-${direction}`}
          onMouseDown={(event) => startResize(event, direction)}
        />
      ))}
    </div>
  );
}
