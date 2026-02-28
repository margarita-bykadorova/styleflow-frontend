import TokenSelectControl from "./TokenSelectControl";
import {
  FLEX_DIRECTION,
  FLEX_DIRECTION_OPTIONS,
  JUSTIFY_CONTENT,
  JUSTIFY_CONTENT_OPTIONS,
  ALIGN_ITEMS,
  ALIGN_ITEMS_OPTIONS,
  GRID_COLUMNS,
  GRID_COLUMNS_OPTIONS,
  JUSTIFY_ITEMS,
  JUSTIFY_ITEMS_OPTIONS
} from "../tailwindMap";

export default function LayoutControl({ styles = {}, tw = {}, onPatch }) {
  const clearGrid = {
    gridTemplateColumns: undefined,
    justifyItems: undefined
  }
  const clearFlex = {
    flexDirection: undefined,
    justifyContent: undefined
  }

  return (
    <>
      <div className="field">
        <label>Display</label>

        <select
          value={tw.display ?? ""}
          onChange={(e) => {
            const token = e.target.value

            if (token === "flex") {
              onPatch({
                styles: { ...styles, display: token, ...clearGrid },
                tw: { ...tw, display: token, ...clearGrid }
              })
              return
            }

            if (token === "grid") {
              onPatch({
                styles: { ...styles, display: token, ...clearFlex },
                tw: { ...tw, display: token, ...clearFlex }
              })
              return
            }

            onPatch({
              styles: { ...styles, display: undefined, ...clearFlex, ...clearGrid },
              tw: { ...tw, display: undefined, ...clearFlex, ...clearGrid }
            })
          }}
        >
          <option value="">default</option>
          <option value="flex">flex</option>
          <option value="grid">grid</option>
        </select>
      </div>

      {tw.display === "flex" && (
        <>
          <TokenSelectControl
            label="Flex direction"
            prop="flexDirection"
            map={FLEX_DIRECTION}
            options={FLEX_DIRECTION_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />

          <TokenSelectControl
            label="Justify content"
            prop="justifyContent"
            map={JUSTIFY_CONTENT}
            options={JUSTIFY_CONTENT_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />

          <TokenSelectControl
            label="Align items"
            prop="alignItems"
            map={ALIGN_ITEMS}
            options={ALIGN_ITEMS_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />
        </>
      )}

      {tw.display === "grid" && (
        <>
          <TokenSelectControl
            label="Grid columns"
            prop="gridTemplateColumns"
            map={GRID_COLUMNS}
            options={GRID_COLUMNS_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />

          <TokenSelectControl
            label="Align items"
            prop="alignItems"
            map={ALIGN_ITEMS}
            options={ALIGN_ITEMS_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />

          <TokenSelectControl
            label="Justify items"
            prop="justifyItems"
            map={JUSTIFY_ITEMS}
            options={JUSTIFY_ITEMS_OPTIONS}
            styles={styles}
            tw={tw}
            onPatch={onPatch}
          />
        </>
      )}
    </>
  )
}