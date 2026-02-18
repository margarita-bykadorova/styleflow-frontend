import { FONT_FAMILY, FONT_FAMILY_OPTIONS } from "../tailwindMap";

export default function FontFamilyControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font family</label>
      <select
        value={tw.fontFamily ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, fontFamily: undefined },
              tw: { ...tw, fontFamily: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, fontFamily: FONT_FAMILY[token] },
            tw: { ...tw, fontFamily: token }
          })
        }}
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