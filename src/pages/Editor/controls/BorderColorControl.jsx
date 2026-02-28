import { applyColor } from "./utils"

export default function BorderColorControl({ custom = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border color</label>
      <input
        type="color"
        value={styles.borderColor ?? "#000000"}
        onChange={(e) =>
          applyColor({
            color: e.target.value,
            prop: "borderColor",
            styles,
            custom,
            onPatch
          })
        }
      />
    </div>
  )
}