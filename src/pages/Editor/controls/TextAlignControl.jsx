import { TEXT_ALIGN, TEXT_ALIGN_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function TextAlignControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Text align</label>
      <select
        value={tw.textAlign ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "textAlign",
            map: TEXT_ALIGN,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>

        {TEXT_ALIGN_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}
