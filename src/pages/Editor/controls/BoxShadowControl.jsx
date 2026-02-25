import { BOX_SHADOW, BOX_SHADOW_OPTIONS } from "../tailwindMap";

export default function BoxShadowControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Shadow</label>
      <select
        value={tw.boxShadow ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, boxShadow: undefined },
              tw: { ...tw, boxShadow: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, boxShadow: BOX_SHADOW[token] },
            tw: { ...tw, boxShadow: token }
          })
        }}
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