export default function BackgroundColorControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Background</label>
      <input
        type="color"
        name="backgroundColor"
        value={styles.backgroundColor ?? "#ffffff"}
        onChange={(e) => {
          const color = e.target.value

          onPatch({
            styles: { ...styles, backgroundColor: color },
            tw: { ...tw, backgroundColor: `bg-[${color}]` }
          })
        }}
      />
    </div>
  )
}
