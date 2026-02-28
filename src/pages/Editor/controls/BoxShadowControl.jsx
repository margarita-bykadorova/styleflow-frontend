import { BOX_SHADOW, BOX_SHADOW_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function BoxShadowControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Shadow</label>
      <select
        value={tw.boxShadow ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "boxShadow",
            map: BOX_SHADOW,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {BOX_SHADOW_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}