export default function TextColorControl({ custom = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Text color</label>
      <input
        type="color"
        value={styles.color ?? "#000000"}
        onChange={(e) => {
          const color = e.target.value

          onPatch({
            styles: {
              ...styles,
              color: color
            },
            custom: {
              ...custom,
              color: color
            }
          })
        }}
      />
    </div>
  )
}