import { updateClassStyle } from "./classStyles"

function parseAiPatchEntries(entries = []) {
  return Object.fromEntries(
    entries.map(({ property, value }) => [property, value])
  )
}

function parseAiPatch(patch) {
  return {
    styles: parseAiPatchEntries(patch.styles),
    tw: parseAiPatchEntries(patch.tw),
    classStyles: patch.classStyles.map((classStyle) => ({
      className: classStyle.className,
      styles: parseAiPatchEntries(classStyle.styles),
      tw: parseAiPatchEntries(classStyle.tw),
    })),
  }
}

export function applyAiPatch(page, patch) {
  if (!page || !patch) return page

  const parsedPatch = parseAiPatch(patch)

  let updatedPage = {
    ...page,
    data: {
      ...(page.data ?? {}),
      styles: {
        ...(page.data?.styles ?? {}),
        ...parsedPatch.styles,
      },
      tw: {
        ...(page.data?.tw ?? {}),
        ...parsedPatch.tw,
      },
    },
  }

  parsedPatch.classStyles.forEach(({ className, styles, tw }) => {
    updatedPage = updateClassStyle(updatedPage, className, {
      styles,
      tw,
    })
  })

  return updatedPage
}
