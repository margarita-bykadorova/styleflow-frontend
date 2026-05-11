import "./Dashboard.css"
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext.jsx'
import { getPages, createPage, deletePage } from "../../api.js"
import CreatePageModal from "../../components/CreatePageModal.jsx"
import DashboardSidebar from "./DashboardSidebar.jsx"
import { formatRelativeTime } from "../../utils/formatRelativeTime.js"

function Dashboard() {
  const [pages, setPages] = React.useState([])
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const [error, setError] = React.useState("")
  const [loadingPages, setLoadingPages] = React.useState(true)
  const [creatingPage, setCreatingPage] = React.useState(false)
  const [now, setNow] = React.useState(Date.now())
  const [filters, setFilters] = React.useState({
    searchQuery: "",
    sortBy: "updated",
    order: "desc",
  })

  const navigate = useNavigate()
  const { authRequest } = React.useContext(AuthContext)

  // --- Data loading ---

  const loadPages = React.useCallback(async () => {
    setLoadingPages(true)

    const result = await authRequest((token) => getPages(token))

    if (result.error) {
      setError(result.error.message || "Failed to load pages.")
      setLoadingPages(false)
      return
    }

    setError("")
    setPages(result.data ?? [])
    setLoadingPages(false)
  }, [authRequest])

  React.useEffect(() => {
    loadPages()
  }, [loadPages])

  React.useEffect(() => {
    const intervalId = setInterval(() => {
      setNow(Date.now());
    }, 60_000);

    return () => clearInterval(intervalId);
  }, []);

  // --- Page actions ---

  async function handleDeletePage(id) {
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

  function handleOpenPage(id) {
    navigate(`/pages/${id}`)
  }

  // --- Modal actions ---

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

  // --- Filtering and sorting ---

  const visiblePages = React.useMemo(() => {
    return [...pages]
      .filter((page) => {
        const query = filters.searchQuery.trim().toLowerCase()
        if (!query) return true

        return page.name.toLowerCase().includes(query)
      })
      .sort((a, b) => {
        if (filters.sortBy === "name") {
          return filters.order === "asc"
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name)
        }

        const dateKey = filters.sortBy === "created" ? "created_at" : "updated_at"

        return filters.order === "asc"
          ? new Date(a[dateKey]) - new Date(b[dateKey])
          : new Date(b[dateKey]) - new Date(a[dateKey])
      })
  }, [pages, filters])

  // --- Render helpers ---

  const pageElements = visiblePages.map(page => {
    return (
      <article key={page.id} className="page-card">

        <div className="page-card-preview">
          {page.thumbnail ? (
            <img
              className="page-thumbnail"
              src={`${page.thumbnail}?v=${new Date(page.updated_at).getTime()}`}
              alt={`${page.name} thumbnail`}
            />
          ) : (
            <div className="page-thumbnail empty-thumbnail">No preview</div>
          )}
        </div>

        <div className="page-card-body">
          <div className="page-card-info">
            <h3>{page.name}</h3>
            <p className="page-meta">
              Last edited {formatRelativeTime(page.updated_at, now)}
            </p>
          </div>
          <div className="page-card-actions">
            <button className="btn-primary open-button" onClick={() => handleOpenPage(page.id)}>Open</button>
            <button className="btn-delete icon-btn delete-button" onClick={() => handleDeletePage(page.id)} title="Delete page">
              <span className="material-symbols-outlined">delete</span>
            </button>
          </div>
        </div>

      </article>
    )
  })

  return (
    <section className="dashboard">
      <DashboardSidebar
        filters={filters}
        onFiltersChange={setFilters}
        onCreatePage={openModal}
      />

      <main className="dashboard-main">
        {!modalIsOpen && error && <p className="dashboard-error">{error}</p>}

        <CreatePageModal
          isOpen={modalIsOpen}
          onClose={closeModal}
          onCreate={createNewPage}
          error={error}
          isLoading={creatingPage}
        />

        <div className="page-grid">
          {loadingPages ? (
            <p className="dashboard-state">Loading pages...</p>
          ) : pages.length === 0 ? (
            <p className="dashboard-state">No pages yet. Create your first page.</p>
          ) : visiblePages.length === 0 ? (
            <p className="dashboard-state">No pages match your search.</p>
          ) : (
            pageElements
          )}
        </div>
      </main>
    </section>
  )
}

export default Dashboard
