import { BORDER_WIDTH, BORDER_WIDTH_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function BorderWidthControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border width</label>
      <select
        value={tw.borderWidth ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "borderWidth",
            map: BORDER_WIDTH,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {BORDER_WIDTH_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}