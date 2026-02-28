import { GAP, GAP_OPTIONS } from "../tailwindMap";
import { applyToken } from "./utils";

export default function GapControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Gap</label>
      <select
        value={tw.gap ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop: "gap",
            map: GAP,
            styles,
            tw,
            onPatch
          })
        }
      >
        <option value="">default</option>
        {GAP_OPTIONS.map((token) => (
          <option key={token} value={token}>{token}</option>
        ))}
      </select>
    </div>
  )
}