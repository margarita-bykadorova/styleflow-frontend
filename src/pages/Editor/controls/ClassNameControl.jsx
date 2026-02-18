export default function ClassNameControl({ className = "", onPatch }) {
  return (
    <div className="field">
      <label>Class name</label>
      <input
        type="text"
        value={className}
        onChange={(e) =>
          onPatch({
            className: e.target.value
          })
        }
      />
    </div>
  )
}