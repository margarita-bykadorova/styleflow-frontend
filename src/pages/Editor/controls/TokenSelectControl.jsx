import { applyToken } from "./utils"

export default function TokenSelectControl({ label, prop, map, options, tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>{label}</label>

      <select
        value={tw[prop] ?? ""}
        onChange={(e) =>
          applyToken({
            token: e.target.value,
            prop,
            map,
            styles,
            tw,
            onPatch,
          })
        }
      >
        <option value="">default</option>

        {options.map((token) => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}
      </select>
    </div>
  )
}