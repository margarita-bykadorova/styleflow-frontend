export default function DashboardSidebar({ filters, onFiltersChange, onCreatePage }) {
  const { searchQuery, sortBy, order } = filters;

  function updateFilter(patch) {
    onFiltersChange({
      ...filters,
      ...patch,
    });
  }

  return (
    <aside className="dashboard-sidebar">
      <button type="button" onClick={onCreatePage}>
        + New Page
      </button>

      <input
        type="text"
        placeholder="Search pages..."
        value={searchQuery}
        onChange={(e) => updateFilter({ searchQuery: e.target.value })}
      />

      <label>
        Sort by
        <select
          value={sortBy}
          onChange={(e) => updateFilter({ sortBy: e.target.value })}
        >
          <option value="updated">Last edited</option>
          <option value="created">Date created</option>
          <option value="title">Title</option>
        </select>
      </label>

      <label>
        Order
        <select
          value={order}
          onChange={(e) => updateFilter({ order: e.target.value })}
        >
          <option value="desc">
            {sortBy === "title" ? "Z-A" : "Newest first"}
          </option>
          <option value="asc">
            {sortBy === "title" ? "A-Z" : "Oldest first"}
          </option>
        </select>
      </label>
    </aside>
  );
}
