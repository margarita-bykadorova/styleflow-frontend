import { HEIGHT, HEIGHT_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function HeightControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Height"
      prop="height"
      map={HEIGHT}
      options={HEIGHT_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
