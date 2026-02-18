import { TEXT_ALIGN, TEXT_ALIGN_OPTIONS } from "../tailwindMap";

export default function TextAlignControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Text align</label>
      <select
        value={tw.textAlign ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, textAlign: undefined },
              tw: { ...tw, textAlign: undefined }
            })
            return
          }

          onPatch({
            styles: { ...styles, textAlign: TEXT_ALIGN[token] },
            tw: { ...tw, textAlign: token }
          })
        }}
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
