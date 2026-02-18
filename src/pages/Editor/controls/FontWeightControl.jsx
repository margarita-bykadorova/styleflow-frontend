import { FONT_WEIGHT, FONT_WEIGHT_OPTIONS } from "../tailwindMap";

export default function FontWeightControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font weight</label>
      <select
        value={tw.fontWeight ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, fontWeight: undefined },
              tw: { ...tw, fontWeight: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, fontWeight: FONT_WEIGHT[token] },
            tw: { ...tw, fontWeight: token }
          })
        }}
      >
        <option value="">default</option>

        {FONT_WEIGHT_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}