import { BORDER_RADIUS, BORDER_RADIUS_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function BorderRadiusControl({ styles, tw, onPatch }) {
  return (
    <TokenSelectControl
      label="Border radius"
      prop="borderRadius"
      map={BORDER_RADIUS}
      options={BORDER_RADIUS_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}