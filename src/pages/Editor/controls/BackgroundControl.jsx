export default function BackgroundColorControl({ styles = {}, custom = {}, onPatch }) {
  return (
    <div className="field">
      <label>Background</label>
      <input
        type="color"
        name="backgroundColor"
        value={styles?.backgroundColor ?? "#ffffff"}
        onChange={(e) => {
          const color = e.target.value
          onPatch({
            styles: {
              ...styles,
              backgroundColor: color
            },
            custom: {
              ...custom,
              backgroundColor: color
            }
          })
        }}
      />
    </div>
  )
}
