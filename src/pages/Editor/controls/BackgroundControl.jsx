import { applyColor } from "./utils"

export default function BackgroundColorControl({ styles = {}, custom = {}, onPatch }) {
  return (
    <div className="field">
      <label>Background</label>
      <input
        type="color"
        name="backgroundColor"
        value={styles.backgroundColor ?? "#ffffff"}
        onChange={(e) =>
          applyColor({
            color: e.target.value,
            prop: "backgroundColor",
            styles,
            custom,
            onPatch
          })
        }
      />
    </div>
  )
}
