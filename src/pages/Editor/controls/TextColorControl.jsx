export default function TextColorControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Text color</label>
      <input
        type="color"
        value={styles.color ?? "#000000"}
        onChange={(e) => {
          const color = e.target.value

          onPatch({
            styles: { ...styles, color: color },
            tw: { ...tw, color: `text-[${color}]` }
          })
        }}
      />
    </div>
  )
}
