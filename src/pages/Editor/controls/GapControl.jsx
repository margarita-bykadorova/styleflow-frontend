import { GAP, GAP_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function GapControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Gap"
      prop="gap"
      map={GAP}
      options={GAP_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}