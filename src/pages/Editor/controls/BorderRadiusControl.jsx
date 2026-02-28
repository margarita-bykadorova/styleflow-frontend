import { BORDER_RADIUS, BORDER_RADIUS_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function BorderRadiusControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border radius</label>
      <select
        value={tw.borderRadius ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "borderRadius",
            map: BORDER_RADIUS,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {BORDER_RADIUS_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}