import { BORDER_WIDTH, BORDER_WIDTH_OPTIONS } from "../tailwindMap";

export default function BorderWidthControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border width</label>
      <select
        value={tw.borderWidth ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, borderWidth: undefined },
              tw: { ...tw, borderWidth: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, borderWidth: BORDER_WIDTH[token] },
            tw: { ...tw, borderWidth: token }
          })
        }}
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