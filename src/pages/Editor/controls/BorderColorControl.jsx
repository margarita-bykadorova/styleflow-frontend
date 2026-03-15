export default function BorderColorControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border color</label>
      <input
        type="color"
        value={styles.borderColor ?? "#000000"}
        onChange={(e) => {
          const color = e.target.value

          onPatch({
            styles: { ...styles, borderColor: color },
            tw: { ...tw, borderColor: `border-[${color}]` }
          })
        }}
      />
    </div>
  )
}
