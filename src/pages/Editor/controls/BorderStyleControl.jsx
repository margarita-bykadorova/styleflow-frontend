import { BORDER_STYLE, BORDER_STYLE_OPTIONS } from "../tailwindMap";

export default function BorderStyleControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border style</label>
      <select
        value={tw.borderStyle ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, borderStyle: undefined },
              tw: { ...tw, borderStyle: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, borderStyle: BORDER_STYLE[token] },
            tw: { ...tw, borderStyle: token }
          })
        }}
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