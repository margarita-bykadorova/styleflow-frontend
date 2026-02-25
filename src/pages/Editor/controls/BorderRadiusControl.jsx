import { BORDER_RADIUS, BORDER_RADIUS_OPTIONS } from "../tailwindMap";

export default function BorderRadiusControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <div className="field">
      <label>Border radius</label>
      <select
        value={tw.borderRadius ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, borderRadius: undefined },
              tw: { ...tw, borderRadius: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, borderRadius: BORDER_RADIUS[token] },
            tw: { ...tw, borderRadius: token }
          })
        }}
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