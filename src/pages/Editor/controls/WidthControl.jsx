import { WIDTH, WIDTH_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function WidthControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Width"
      prop="width"
      map={WIDTH}
      options={WIDTH_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
