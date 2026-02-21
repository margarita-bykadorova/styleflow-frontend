import {
  PADDING, PADDING_OPTIONS,
} from "../tailwindMap";

export default function PaddingControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Padding</label>
      <select
        value={tw.padding ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, padding: undefined },
              tw: { ...tw, padding: undefined },
            })
            return
          }

          onPatch({
            styles: { ...styles, padding: PADDING[token] },
            tw: { ...tw, padding: token },
          })
        }}
      >
        <option value="">default</option>
        {PADDING_OPTIONS.map((token) => (
          <option key={token} value={token}>{token}</option>
        ))}
      </select>
    </div>
  )
}