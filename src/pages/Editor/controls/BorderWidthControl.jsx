import { BORDER_WIDTH, BORDER_WIDTH_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function BorderWidthControl({ styles = {}, tw = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Border width"
      prop="borderWidth"
      map={BORDER_WIDTH}
      options={BORDER_WIDTH_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}