import { FONT_SIZE, FONT_SIZE_OPTIONS } from "../tailwindMap"
import TokenSelectControl from "./TokenSelectControl"

export default function FontSizeControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Font size"
      prop="fontSize"
      map={FONT_SIZE}
      options={FONT_SIZE_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}