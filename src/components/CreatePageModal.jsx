import React from "react";
import Modal from "react-modal";

function CreatePageModal({ isOpen, onClose, onCreate, error, isLoading }) {
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    if (isOpen) {
      setName("");
    }
  }, [isOpen]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) {
      return;
    }
    onCreate(name);
  }

  function handleCancel() {
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleCancel}
      className="modal"
      overlayClassName="modal-overlay"
      contentLabel="Create New Page"
    >
      <h3>Create a new page</h3>

      {error && <p className="modal-error">{error}</p>}

      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="modal-field">
          <label htmlFor="page-name">Page title</label>
          <input
            id="page-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Landing Page"
          />
        </div>

        <div className="modal-actions">
          <button type="submit" className="btn-primary" disabled={isLoading}>
            {isLoading ? "Creating..." : "Create"}
          </button>
          <button type="button" className="btn-neutral" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default CreatePageModal;
