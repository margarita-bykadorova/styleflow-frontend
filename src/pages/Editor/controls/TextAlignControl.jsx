import { TEXT_ALIGN, TEXT_ALIGN_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function TextAlignControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Text align"
      prop="textAlign"
      map={TEXT_ALIGN}
      options={TEXT_ALIGN_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
