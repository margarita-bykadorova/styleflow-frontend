import { FONT_FAMILY, FONT_FAMILY_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function FontFamilyControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Font family"
      prop="fontFamily"
      map={FONT_FAMILY}
      options={FONT_FAMILY_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}