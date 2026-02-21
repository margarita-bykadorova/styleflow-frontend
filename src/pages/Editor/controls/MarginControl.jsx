import React from "react";
import { SPACING, SPACING_OPTIONS } from "../tailwindMap";
const SIDES = ["Top", "Right", "Bottom", "Left"]

export default function MarginControl({ tw = {}, styles = {}, onPatch }) {
  const [marginMode, setMarginMode] = React.useState("")

  function sideKey(side) {
    return `margin${side}`
  }

  function sidePrefix(side) {
    return `m${side[0].toLowerCase()}-`
  }

  function clearAllMarginsPatch() {
    const stylesPatch = { ...styles }
    const twPatch = { ...tw, margin: undefined }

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
          onPatch(clearAllMarginsPatch())
          return
        }

        onPatch({
          styles: { ...styles, [styleKey]: SPACING[n] },
          tw: { ...tw, margin: undefined, [styleKey]: `${prefix}${n}` },
        })
      },
    }
  }

  function setAll(n) {
    const stylesPatch = { ...styles }

    if (n === "") {
      onPatch(clearAllMarginsPatch())
      return
    }

    const value = SPACING[n]
    const twPatch = { ...tw, margin: `m-${n}` }

    SIDES.forEach((side) => {
      stylesPatch[sideKey(side)] = value
      twPatch[sideKey(side)] = `${sidePrefix(side)}${n}`
    })

    onPatch({ styles: stylesPatch, tw: twPatch })
  }

  return (
    <>
      <div className="field">
        <label>Margin</label>
        <select
          value={marginMode}
          onChange={(e) => {
            const nextMode = e.target.value
            setMarginMode(nextMode)

            if (nextMode === "") {
              onPatch(clearAllMarginsPatch())
            }
          }}
        >
          <option value="">default</option>
          <option value="all">Same on all sides</option>
          <option value="sides">Different per side</option>
        </select>
      </div>

      {marginMode === "all" &&
        <div className="field">
          <label>Margin (all sides)</label>
          <select
            value={tw.margin ? tw.margin.replace("m-", "") : ""}
            onChange={(e) => setAll(e.target.value)}
          >
            <option value="">default</option>
            {SPACING_OPTIONS.map(n => (
              <option key={n} value={n}> m-{n} </option>
            ))}
          </select>
        </div>
      }

      {marginMode === "sides" && (
        <>
          {SIDES.map((side) => (
            <div className="field" key={side}>
              <label>Margin {side}</label>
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