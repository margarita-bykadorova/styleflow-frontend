export default function ContentControl({ content = "", onPatch }) {
  return (
    <div className="field field--stack">
      <label>Content</label>
      <textarea
        name="content"
        placeholder="Type here..."
        rows={1}
        value={content}
        onFocus={(e) => {
          e.target.style.height = "auto"
          e.target.style.height = e.target.scrollHeight + "px"
        }}
        onChange={(e) => {
          e.target.style.height = "auto"
          e.target.style.height = e.target.scrollHeight + "px"

          onPatch({
            content: e.target.value
          })
        }}
        onBlur={(e) => {
          e.target.style.height = "auto"
        }}
      />
    </div>
  )
}