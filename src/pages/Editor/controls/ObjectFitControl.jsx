import { OBJECT_FIT, OBJECT_FIT_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function ObjectFitControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Object fit"
      prop="objectFit"
      map={OBJECT_FIT}
      options={OBJECT_FIT_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
