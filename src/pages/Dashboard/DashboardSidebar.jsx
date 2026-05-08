export default function DashboardSidebar({ filters, onFiltersChange, onCreatePage }) {
  const { searchQuery, sortBy, order } = filters;

  function updateFilter(patch) {
    const next = { ...filters, ...patch };

    if (patch.sortBy === "name") {
      next.order = "asc";
    } else if (patch.sortBy) {
      next.order = "desc";
    }

    onFiltersChange(next);
  }

  return (
    <aside className="dashboard-sidebar">

      <div className="sidebar-section">
        <span className="sidebar-section-label">Find</span>
        <div className="sidebar-search">
          <span className="material-symbols-outlined">search</span>
          <input
            type="text"
            placeholder="Search pages..."
            value={searchQuery}
            onChange={(e) => updateFilter({ searchQuery: e.target.value })}
          />
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-section-label">Organize</span>
        <div className="sidebar-controls">
          <label className="sidebar-label">
            Sort by
            <div className="select-field">
              <select
                value={sortBy}
                onChange={(e) => updateFilter({ sortBy: e.target.value })}
              >
                <option value="updated">Last edited</option>
                <option value="created">Date created</option>
                <option value="name">Title</option>
              </select>
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </label>

          <label className="sidebar-label">
            Order
            <div className="select-field">
              <select
                value={order}
                onChange={(e) => updateFilter({ order: e.target.value })}
              >
                <option value="desc">
                  {sortBy === "name" ? "Z → A" : "Newest first"}
                </option>
                <option value="asc">
                  {sortBy === "name" ? "A → Z" : "Oldest first"}
                </option>
              </select>
              <span className="material-symbols-outlined">expand_more</span>
            </div>
          </label>
        </div>
      </div>

      <div className="sidebar-section sidebar-create">
        <span className="sidebar-section-label">Create</span>
        <button type="button" className="btn-primary sidebar-new-btn" onClick={onCreatePage}>
          <span className="material-symbols-outlined">add</span>
          New Page
        </button>
      </div>

    </aside>
  );
}
