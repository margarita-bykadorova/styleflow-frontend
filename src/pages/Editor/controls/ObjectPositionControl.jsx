import { OBJECT_POSITION, OBJECT_POSITION_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function ObjectPositionControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Object position"
      prop="objectPosition"
      map={OBJECT_POSITION}
      options={OBJECT_POSITION_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
