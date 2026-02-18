import { FONT_SIZE, FONT_SIZE_OPTIONS } from "../tailwindMap"

export default function FontSizeControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Font size</label>
      <select
        value={tw?.fontSize ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, fontSize: undefined },
              tw: { ...tw, fontSize: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, fontSize: FONT_SIZE[token] },
            tw: { ...tw, fontSize: token }
          })
        }}
      >
        <option value="">default</option>

        {FONT_SIZE_OPTIONS.map(token => (
          <option key={token} value={token}>
            {token}
          </option>
        ))}

      </select>
    </div>
  )
}