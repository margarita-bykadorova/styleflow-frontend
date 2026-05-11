import React from "react"
import { captureThumbnail } from "../utils/captureThumbnail"

export default function useAutosave(page, saveFn, shadowCanvasRef, delay = 2000) {
  const [saveStatus, setSaveStatus] = React.useState("idle")
  const timerRef = React.useRef(null)
  const resetTimerRef = React.useRef(null)
  const lastPageIdRef = React.useRef(null)
  const saveFnRef = React.useRef(null)

  // Always call the latest saveFn/page closure without re-subscribing the effect
  saveFnRef.current = async () => {
    setSaveStatus("saving")

    let newThumbnail = null

    try {
      newThumbnail = await captureThumbnail(shadowCanvasRef)
    } catch (error) {
      console.warn("Thumbnail capture failed:", error)
    }

    const thumbnail = newThumbnail ?? page?.thumbnail ?? null
    const ok = await saveFn(thumbnail)

    if (ok) {
      setSaveStatus("saved")
      resetTimerRef.current = setTimeout(() => setSaveStatus("idle"), 2000)
    } else {
      setSaveStatus("error")
    }
  }

  React.useEffect(() => {
    if (!page) return

    if (lastPageIdRef.current !== page.id) {
      // Fresh page load — record the ID, do not autosave
      lastPageIdRef.current = page.id
      return
    }

    clearTimeout(timerRef.current)
    setSaveStatus("pending")
    timerRef.current = setTimeout(() => saveFnRef.current(), delay)

    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(resetTimerRef.current)
    }
  }, [page, delay])

  function retrySave() {
    clearTimeout(timerRef.current)
    saveFnRef.current()
  }

  return { saveStatus, retrySave }
}
