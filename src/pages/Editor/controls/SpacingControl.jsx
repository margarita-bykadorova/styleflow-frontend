import React from "react";
import { SPACING, SPACING_OPTIONS } from "../tailwindMap";
const SIDES = ["Top", "Right", "Bottom", "Left"]

export default function SpacingControl({ type, tw = {}, styles = {}, onPatch }) {
  if (type !== "margin" && type !== "padding") return null
  const [spacingMode, setSpacingMode] = React.useState("")

  const twPrefix = type === "margin" ? "m" : "p"
  const label = type[0].toUpperCase() + type.slice(1)

  function sideKey(side) {
    return `${type}${side}`
  }

  function sidePrefix(side) {
    return `${twPrefix}${side[0].toLowerCase()}-`
  }

  function clearSpacingPatch() {
    const stylesPatch = { ...styles }
    const twPatch = { ...tw, [type]: undefined }

    SIDES.forEach((side) => {
      const key = sideKey(side)
      stylesPatch[key] = undefined
      twPatch[key] = undefined
    })

    return { styles: stylesPatch, tw: twPatch }
  }

  function getSideProps(side) {
    const styleKey = sideKey(side)
    const prefix = sidePrefix(side)

    return {
      value: tw[styleKey] ? tw[styleKey].replace(prefix, "") : "",
      onChange: (e) => {
        const spacingScale = e.target.value

        if (spacingScale === "") {
          onPatch({
            styles: { ...styles, [styleKey]: undefined },
            tw: { ...tw, [type]: undefined, [styleKey]: undefined },
          })
          return
        }

        onPatch({
          styles: { ...styles, [styleKey]: SPACING[spacingScale] },
          tw: { ...tw, [type]: undefined, [styleKey]: `${prefix}${spacingScale}` },
        })
      },
    }
  }

  function setAll(spacingScale) {
    const stylesPatch = { ...styles }

    if (spacingScale === "") {
      onPatch(clearSpacingPatch())
      return
    }

    const cssValue = SPACING[spacingScale]
    const twPatch = { ...tw, [type]: `${twPrefix}-${spacingScale}` }

    SIDES.forEach((side) => {
      stylesPatch[sideKey(side)] = cssValue
      twPatch[sideKey(side)] = `${sidePrefix(side)}${spacingScale}`
    })

    onPatch({ styles: stylesPatch, tw: twPatch })
  }

  return (
    <>
      <div className="field">
        <label>{label}</label>
        <select
          value={spacingMode}
          onChange={(e) => {
            const nextMode = e.target.value
            setSpacingMode(nextMode)

            if (nextMode === "") {
              onPatch(clearSpacingPatch())
            }
          }}
        >
          <option value="">default</option>
          <option value="all">Same on all sides</option>
          <option value="sides">Different per side</option>
        </select>
      </div>

      {spacingMode === "all" &&
        <div className="field field--nested">
          <label>- all sides</label>
          <select
            value={tw[type] ? tw[type].replace(`${twPrefix}-`, "") : ""}
            onChange={(e) => setAll(e.target.value)}
          >
            <option value="">default</option>
            {SPACING_OPTIONS.map(spacingScale => (
              <option key={spacingScale} value={spacingScale}> {twPrefix}-{spacingScale} </option>
            ))}
          </select>
        </div>
      }

      {spacingMode === "sides" && (
        <>
          {SIDES.map((side) => (
            <div className="field field--nested" key={side}>
              <label>- {side}</label>
              <select {...getSideProps(side)}>
                <option value="">default</option>
                {SPACING_OPTIONS.map((spacingScale) => (
                  <option key={spacingScale} value={spacingScale}>
                    {`${sidePrefix(side)}${spacingScale}`}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </>
      )}
    </>
  )
}