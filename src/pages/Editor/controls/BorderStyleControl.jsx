import { BORDER_STYLE, BORDER_STYLE_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function BorderStyleControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border style</label>
      <select
        value={tw.borderStyle ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "borderStyle",
            map: BORDER_STYLE,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {BORDER_STYLE_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}