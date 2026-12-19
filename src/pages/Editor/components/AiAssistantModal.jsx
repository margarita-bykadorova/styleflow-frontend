import React from "react";
import useFloatingModal from "../hooks/useFloatingModal";
import { RESIZE_DIRECTIONS } from "../editorConstants";
import { getStyleSuggestion } from "../../../api";
import { EditorContext } from "../EditorContext";
import { AuthContext } from "../../../context/AuthContext";
import { nanoid } from "nanoid";

const AI_ERROR_MESSAGES = {
  502: "The assistant couldn't respond. Please try again.",
  504: "The assistant took too long to respond. Please try again.",
};

export default function AiAssistantModal({
  isMinimized,
  focusAiRequest,
  onMinimize,
  onRestore,
  onClose,
}) {
  const {
    page,
    handlePreviewAiPatch,
    handlePreviewAiStructure,
    handleAcceptAiPatch,
    handleRejectAiPatch,
    saveAiSession,
    discardAiSession,
  } = React.useContext(EditorContext)
  const { authRequest } = React.useContext(AuthContext)

  const { modalRef, x, y, width, height, startDrag, startResize } = useFloatingModal();
  const [messages, setMessages] = React.useState([]);
  const [sessionId] = React.useState(() => nanoid());
  const [prompt, setPrompt] = React.useState("");
  const [pendingSuggestionId, setPendingSuggestionId] = React.useState(null)
  const [isLoading, setIsLoading] = React.useState(false);
  const messagesEndRef = React.useRef(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  React.useEffect(() => {
    if (!isMinimized) {
      modalRef.current?.focus();
    }
  }, [focusAiRequest, isMinimized, modalRef]);

  function handleRequestClose() {
    const confirmed = window.confirm(
      "Are you sure you want to close the assistant? Your page changes will not be saved."
    );

    if (!confirmed) return;

    discardAiSession();
    onClose();
  }

  function addMessage(message) {
    const newMessage = {
      hidden: false,
      ...message,
      id: nanoid(),
    }

    setMessages((prev) => [...prev, newMessage])
    return newMessage
  }

  async function handleSend(e) {
    e.preventDefault();

    const userMessage = prompt.trim();
    if (!userMessage) return;

    const newUserMessage = {
      id: nanoid(),
      hidden: false,
      role: "user",
      type: "message",
      message: userMessage,
    }

    const conversationHistory = [
      ...messages,
      newUserMessage,
    ]

    const apiMessages = conversationHistory.filter((message) => !message.isError).map((message) => {
      if (message.type === "message") {
        return {
          role: message.role,
          content: message.message,
        };
      }

      if (message.type === "styleSuggestion") {
        return {
          role: message.role,
          content: JSON.stringify({
            id: message.id,
            type: message.type,
            summary: message.styleSuggestion.summary,
            followUp: message.styleSuggestion.followUp,
          }),
        };
      }

      return {
        role: message.role,
        content: JSON.stringify({
          id: message.id,
          type: message.type,
          summary: message.structureSuggestion.summary,
          followUp: message.structureSuggestion.followUp,
        }),
      };
    });

    setMessages(conversationHistory);
    setPrompt("");
    setIsLoading(true);

    try {
      const { data, error } = await authRequest((token) =>
        getStyleSuggestion(apiMessages, page.data, sessionId, token)
      );

      if (error) {
        addMessage({
          role: "assistant",
          type: "message",
          isError: true,
          message: error.status === 429
            ? error.message
            : AI_ERROR_MESSAGES[error.status] ?? "Something went wrong",
        });
        return;
      }

      const response = data.response

      const assistantMessage = addMessage({
        role: "assistant",
        ...response,
      })

      if (
        assistantMessage.type === "styleSuggestion" &&
        assistantMessage.styleSuggestion
      ) {
        handlePreviewAiPatch(assistantMessage.styleSuggestion.patch);
        setPendingSuggestionId(assistantMessage.id);
      }

      if (
        assistantMessage.type === "structureSuggestion" &&
        assistantMessage.structureSuggestion
      ) {
        handlePreviewAiStructure(
          assistantMessage.structureSuggestion.page
        );

        setPendingSuggestionId(assistantMessage.id);
      }

    } finally {
      setIsLoading(false);
    }
  }

  // Enter adds a new line, Cmd/Ctrl+Enter sends
  function handlePromptKeyDown(event) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      event.currentTarget.form.requestSubmit();
    }
  }

  function handleAcceptSuggestion() {
    handleAcceptAiPatch()
    setPendingSuggestionId(null)
  }

  function handleRejectSuggestion() {
    if (!pendingSuggestionId) return

    handleRejectAiPatch()

    addMessage({
      role: "user",
      type: "message",
      message: `Suggestion "${pendingSuggestionId}" was rejected by the user. Avoid repeating the same changes unless the user asks for them.`,
      hidden: true,
    })

    setPendingSuggestionId(null)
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
      className={`ai-modal ${isMinimized ? "ai-modal-minimized" : ""}`}
      style={{
        left: x,
        top: y,
        width,
        height: isMinimized ? "auto" : height,
      }}
      tabIndex={-1}
    >
      <div className="ai-modal-header" onMouseDown={startDrag}>
        <div className="ai-modal-header-top">
          <h2>AI Assistant</h2>

          <div className="ai-modal-header-actions">
            <button
              type="button"
              className="icon-btn"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={isMinimized ? onRestore : onMinimize}
              title={isMinimized ? "Expand AI Assistant" : "Minimize AI Assistant"}
            >
              <span className="material-symbols-outlined">
                {isMinimized ? "expand_content" : "minimize"}
              </span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={handleRequestClose}
              title="Close AI Assistant"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>

        {!isMinimized && (
          <p>Ask for layout and style suggestions</p>
        )}
      </div>

      {!isMinimized && (
        <>
          <div className="ai-modal-body">
            {messages.length === 0 && (
              <div className="ai-empty-message">
                <p>A temporary version of your page has been created.</p>
                <p>AI suggestions and your manual edits won't affect the original page until you save them.</p>
              </div>
            )}

            {messages
              .filter((message) => !message.hidden)
              .map((message) => (
                <div
                  key={message.id}
                  className={`ai-message-row ai-message-row-${message.role}`}
                >
                  <div className={`ai-message ai-message-${message.role}`}>
                    {message.type === "message" && message.message}

                    {message.type === "styleSuggestion" &&
                      message.styleSuggestion && (
                        <>
                          <p>{message.styleSuggestion.summary}</p>

                          {message.styleSuggestion.followUp && (
                            <p>{message.styleSuggestion.followUp}</p>
                          )}

                          {message.id === pendingSuggestionId && (
                            <div className="ai-message-actions">
                              <button
                                type="button"
                                onClick={handleRejectSuggestion}
                              >
                                Reject
                              </button>

                              <button
                                type="button"
                                onClick={handleAcceptSuggestion}
                              >
                                Accept
                              </button>
                            </div>
                          )}
                        </>
                      )}

                    {message.type === "structureSuggestion" &&
                      message.structureSuggestion && (
                        <>
                          <p>{message.structureSuggestion.summary}</p>

                          {message.structureSuggestion.followUp && (
                            <p>{message.structureSuggestion.followUp}</p>
                          )}

                          {message.id === pendingSuggestionId && (
                            <div className="ai-message-actions">
                              <button
                                type="button"
                                onClick={handleRejectSuggestion}
                              >
                                Reject
                              </button>

                              <button
                                type="button"
                                onClick={handleAcceptSuggestion}
                              >
                                Accept
                              </button>
                            </div>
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
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={handlePromptKeyDown}
              placeholder="Ask AI to improve this design..."
              disabled={isLoading}
              rows={1}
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
        </>
      )}
    </div>
  );
}
