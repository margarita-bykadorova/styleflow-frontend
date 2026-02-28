import { FONT_FAMILY, FONT_FAMILY_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function FontFamilyControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font family</label>
      <select
        value={tw.fontFamily ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "fontFamily",
            map: FONT_FAMILY,
            styles,
            tw,
            onPatch
          })
        }
      >

        <option value="">default</option>

        {FONT_FAMILY_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}
      </select>
    </div>
  )
}