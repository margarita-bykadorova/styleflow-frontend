import "./Dashboard.css"
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { getPages, createPage, deletePage } from "../../api.js"
import CreatePageModal from "../../components/CreatePageModal.jsx"
import { formatRelativeTime } from "../../utils/formatRelativeTime.js"

function Dashboard() {
  const [pages, setPages] = React.useState([])
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const [error, setError] = React.useState("")
  const [loadingPages, setLoadingPages] = React.useState(true);
  const [creatingPage, setCreatingPage] = React.useState(false);
  const [now, setNow] = React.useState(Date.now());
  const navigate = useNavigate()
  const { authRequest } = React.useContext(AuthContext)

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(Date.now());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, []);

  async function loadPages() {
    setLoadingPages(true)

    const result = await authRequest((token) => getPages(token));

    if (result.error) {
      setError(result.error.message || "Failed to load pages.");
      setLoadingPages(false);
      return;
    }

    setError("");
    setPages(result.data ?? []);
    setLoadingPages(false);
  }

  React.useEffect(() => {
    loadPages();
  }, []);

  async function handleDeleteButton(id) {
    const confirmed = window.confirm("Are you sure you want to delete this page?")
    if (!confirmed) return;

    const result = await authRequest((token) => deletePage(id, token));

    if (result.error) {
      setError(result.error.message || "Failed to delete page.");
      return;
    }

    setError("");
    await loadPages();
  }

  function handleOpenButton(id) {
    navigate(`/pages/${id}`)
  }

  const pageElements = pages.map(page => {
    return (
      <article key={page.id}>
        <h3>{page.name}</h3>
        <p className="page-meta">
          Last edited {formatRelativeTime(page.updated_at, now)}
        </p>

        {page.thumbnail ? (
          <img
            className="page-thumbnail"
            src={page.thumbnail}
            alt={`${page.name} thumbnail`}
          />
        ) : (
          <div className="page-thumbnail empty-thumbnail">No preview</div>
        )}

        <button className='open-button' onClick={() => handleOpenButton(page.id)}>Open</button>
        <button className='delete-button' onClick={() => handleDeleteButton(page.id)}>Delete</button>
      </article>
    )
  })

  function closeModal() {
    setError("")
    setModalIsOpen(false)
  }

  function openModal() {
    setError("")
    setModalIsOpen(true)
  }

  async function createNewPage(name) {
    setCreatingPage(true);

    try {
      const result = await authRequest((token) => createPage(name, token));

      if (result.error || !result.data) {
        setError(result.error?.message || "Failed to create page.");
        return;
      }

      closeModal();
      navigate(`/pages/${result.data.id}`);

    } finally {
      setCreatingPage(false);
    }
  }

  return (
    <section className='dashboard'>
      <h2>My Pages</h2>
      {!modalIsOpen && error && <p className="dashboard-error">{error}</p>}

      <CreatePageModal
        isOpen={modalIsOpen}
        onClose={closeModal}
        onCreate={createNewPage}
        error={error}
        isLoading={creatingPage}
      />

      <div className="dashboard-container">
        <article className="create-card" onClick={openModal}>
          <h3>Create a new page</h3>
        </article>

        {loadingPages ? (
          <p>Loading pages...</p>
        ) : pages.length === 0 ? (
          <p>No pages yet. Create your first page.</p>
        ) : (
          pageElements
        )}
      </div>

    </section>
  )
}

export default Dashboard
