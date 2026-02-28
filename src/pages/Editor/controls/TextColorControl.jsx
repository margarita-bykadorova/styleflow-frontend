import { applyColor } from "./utils"

export default function TextColorControl({ custom = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Text color</label>
      <input
        type="color"
        value={styles.color ?? "#000000"}
        onChange={(e) =>
          applyColor({
            color: e.target.value,
            prop: "color",
            styles,
            custom,
            onPatch
          })
        }
      />
    </div>
  )
}