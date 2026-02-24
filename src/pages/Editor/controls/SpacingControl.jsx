import React from "react";
import { SPACING, SPACING_OPTIONS } from "../tailwindMap";
const SIDES = ["Top", "Right", "Bottom", "Left"]

export default function SpacingControl({ type, tw = {}, styles = {}, onPatch }) {
  const [spacingMode, setSpacingMode] = React.useState("")

  if (type !== "margin" && type !== "padding") return null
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
        const n = e.target.value

        if (n === "") {
          onPatch({
            styles: { ...styles, [styleKey]: undefined },
            tw: { ...tw, [type]: undefined, [styleKey]: undefined },
          })
          return
        }

        onPatch({
          styles: { ...styles, [styleKey]: SPACING[n] },
          tw: { ...tw, [type]: undefined, [styleKey]: `${prefix}${n}` },
        })
      },
    }
  }

  function setAll(n) {
    const stylesPatch = { ...styles }

    if (n === "") {
      onPatch(clearSpacingPatch())
      return
    }

    const value = SPACING[n]
    const twPatch = { ...tw, [type]: `${twPrefix}-${n}` }

    SIDES.forEach((side) => {
      stylesPatch[sideKey(side)] = value
      twPatch[sideKey(side)] = `${sidePrefix(side)}${n}`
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
            {SPACING_OPTIONS.map(n => (
              <option key={n} value={n}> {twPrefix}-{n} </option>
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
                {SPACING_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {`${sidePrefix(side)}${n}`}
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