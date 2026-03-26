import { FLEX, FLEX_OPTIONS } from "../tailwindMap";
import TokenSelectControl from "./TokenSelectControl";

export default function FlexControl({ tw = {}, styles = {}, onPatch }) {
  return (
    <TokenSelectControl
      label="Flex"
      prop="flex"
      map={FLEX}
      options={FLEX_OPTIONS}
      styles={styles}
      tw={tw}
      onPatch={onPatch}
    />
  )
}
