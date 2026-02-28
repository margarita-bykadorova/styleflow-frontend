import { FONT_WEIGHT, FONT_WEIGHT_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function FontWeightControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font weight</label>
      <select
        value={tw.fontWeight ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "fontWeight",
            map: FONT_WEIGHT,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {FONT_WEIGHT_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}