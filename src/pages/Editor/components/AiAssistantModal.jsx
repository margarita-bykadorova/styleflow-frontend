import useDraggableModal from "../hooks/useDraggableModal";

export default function AiAssistantModal({ onClose }) {
  const { modalRef, x, y, startDrag } = useDraggableModal();

  return (
    <div ref={modalRef} className="ai-modal" style={{ left: x, top: y }}>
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
        <p className="ai-empty-message">
          Tell me what you want to improve on this page.
        </p>
      </div>

      <form className="ai-modal-input-row">
        <input
          type="text"
          placeholder="Ask AI to improve this design..."
        />

        <button type="submit" className="btn-secondary">
          Send
        </button>
      </form>
    </div>
  );
}
