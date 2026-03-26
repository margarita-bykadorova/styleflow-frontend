import { OPACITY, OPACITY_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function OpacityControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Opacity"
      prop="opacity"
      map={OPACITY}
      options={OPACITY_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
