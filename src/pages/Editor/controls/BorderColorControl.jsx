export default function BorderColorControl({ custom = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border color</label>
      <input
        type="color"
        value={styles.borderColor ?? "#000000"}
        onChange={(e) => {
          const color = e.target.value

          onPatch({
            styles: {
              ...styles,
              borderColor: color
            },
            custom: {
              ...custom,
              borderColor: color
            }
          })
        }}
      />
    </div>
  )
}