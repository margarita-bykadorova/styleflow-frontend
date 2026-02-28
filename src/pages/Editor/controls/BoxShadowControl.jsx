import { BOX_SHADOW, BOX_SHADOW_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function BoxShadowControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Box shadow"
      prop="boxShadow"
      map={BOX_SHADOW}
      options={BOX_SHADOW_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}