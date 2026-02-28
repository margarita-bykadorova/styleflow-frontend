import { FONT_WEIGHT, FONT_WEIGHT_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function FontWeightControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Font weight"
      prop="fontWeight"
      map={FONT_WEIGHT}
      options={FONT_WEIGHT_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}