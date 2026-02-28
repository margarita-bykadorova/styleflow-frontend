import { FONT_SIZE, FONT_SIZE_OPTIONS } from "../tailwindMap"
import { applyToken } from "./utils"

export default function FontSizeControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font size</label>
      <select
        value={tw?.fontSize ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "fontSize",
            map: FONT_SIZE,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {FONT_SIZE_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}