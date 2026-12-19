import React from "react"
import { captureThumbnail } from "../utils/captureThumbnail"

export default function useAutosave(
  page,
  saveFn,
  uploadThumbnailFn,
  shadowCanvasRef,
  delay = 2000
) {
  const [autosaveStatus, setAutosaveStatus] = React.useState("idle")
  const timerRef = React.useRef(null)
  const resetTimerRef = React.useRef(null)
  const lastPageIdRef = React.useRef(null)
  const saveFnRef = React.useRef(null)

  // Always call the latest save/page closure without re-subscribing the effect
  React.useLayoutEffect(() => {
    saveFnRef.current = async () => {
      setAutosaveStatus("saving")

      let thumbnail = page?.thumbnail ?? null

      try {
        const thumbnailBlob = await captureThumbnail(shadowCanvasRef)

        if (thumbnailBlob) {
          const thumbnailFile = new File([thumbnailBlob], "thumbnail.png", {
            type: "image/png",
          })

          const uploadResult = await uploadThumbnailFn(thumbnailFile)

          if (!uploadResult.error && uploadResult.data?.url) {
            thumbnail = uploadResult.data.url
          }
        }
      } catch (error) {
        console.warn("Thumbnail upload failed:", error)
      }

      const ok = await saveFn(thumbnail)

      if (ok) {
        setAutosaveStatus("saved")
        resetTimerRef.current = setTimeout(() => setAutosaveStatus("idle"), 2000)
      } else {
        setAutosaveStatus("error")
      }
    }
  })

  React.useEffect(() => {
    if (!page) return

    if (lastPageIdRef.current !== page.id) {
      // Fresh page load — record the ID, do not autosave
      lastPageIdRef.current = page.id
      return
    }

    clearTimeout(timerRef.current)
    setAutosaveStatus("pending")
    timerRef.current = setTimeout(() => saveFnRef.current(), delay)

    return () => {
      clearTimeout(timerRef.current)
      clearTimeout(resetTimerRef.current)
    }
  }, [page, delay])

  function retryAutosave() {
    clearTimeout(timerRef.current)
    saveFnRef.current()
  }

  return { autosaveStatus, retryAutosave }
}
