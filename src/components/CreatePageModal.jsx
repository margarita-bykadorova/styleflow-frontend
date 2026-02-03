import React from "react";
import Modal from "react-modal";

function CreatePageModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    onCreate(name); // use the current value
    setName("");    // then clear local state
  }

  function handleCancel() {
    setName("");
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

      <form className="modal-form" onSubmit={handleSubmit}>
        <label htmlFor="page-name">Page name: </label>
        <input
          id="page-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Home Page"
        />

        <div className="modal-actions">
          <button type="submit">Create</button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default CreatePageModal;