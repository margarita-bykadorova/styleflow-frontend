import { GAP, GAP_OPTIONS } from "../tailwindMap";

export default function GapControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <div className="field">
      <label>Gap</label>
      <select
        value={tw.gap ?? ""}
        onChange={(e) => {
          const token = e.target.value

          if (token === "") {
            onPatch({
              styles: { ...styles, gap: undefined },
              tw: { ...tw, gap: undefined },
            })
            return
          }

          onPatch({
            styles: { ...styles, gap: GAP[token] },
            tw: { ...tw, gap: token },
          })
        }}
      >
        <option value="">default</option>
        {GAP_OPTIONS.map((token) => (
          <option key={token} value={token}>{token}</option>
        ))}
      </select>
    </div>
  )
}