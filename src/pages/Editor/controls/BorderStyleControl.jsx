import { BORDER_STYLE, BORDER_STYLE_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function BorderStyleControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Border style"
      prop="borderStyle"
      map={BORDER_STYLE}
      options={BORDER_STYLE_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}