import { updateClassStyle } from "./classStyles"
import { nanoid } from "nanoid"

function parseAiPatchEntries(entries = []) {
  return Object.fromEntries(
    entries.map(({ property, value }) => [property, value])
  )
}

function parseStylePatch(patch) {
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

function parseStructureNode(node) {
  const parsedNode = {
    ...node,
    id: nanoid(),
  }

  if (node.type === "section") {
    return {
      ...parsedNode,
      children: node.children.map(parseStructureNode),
    }
  }

  return {
    ...parsedNode,
    attrs: parseAiPatchEntries(node.attrs),
  }
}

export function applyAiStyleSuggestion(page, patch) {
  if (!page || !patch) return page

  const parsedPatch = parseStylePatch(patch)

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

export function applyAiStructureSuggestion(page, structurePage) {
  if (!page || !structurePage) return page

  let updatedPage = {
    ...page,
    data: {
      ...(page.data ?? {}),
      styles: parseAiPatchEntries(structurePage.styles),
      tw: parseAiPatchEntries(structurePage.tw),
      classStyles: {},
      children: structurePage.children.map(parseStructureNode),
    },
  }

  structurePage.classStyles.forEach(({ className, styles, tw }) => {
    updatedPage = updateClassStyle(updatedPage, className, {
      styles: parseAiPatchEntries(styles),
      tw: parseAiPatchEntries(tw),
    })
  })

  return updatedPage
}
