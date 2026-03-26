import { ASPECT_RATIO, ASPECT_RATIO_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function AspectRatioControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Aspect ratio"
      prop="aspectRatio"
      map={ASPECT_RATIO}
      options={ASPECT_RATIO_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
