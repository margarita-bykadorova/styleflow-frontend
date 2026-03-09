function normalizeSpacing(obj, base) {
  const sides = ["Top", "Right", "Bottom", "Left"]
  const sideValues = sides.map(side => obj[base + side])
  const firstValue = sideValues[0]

  if (
    firstValue !== undefined &&
    sideValues.every(value => value === firstValue)
  ) {
    obj[base] = firstValue
    sides.forEach(side => delete obj[base + side])
  }
}

function buildCssLines(styles) {
  const lines = []
  const normalized = { ...styles }

  normalizeSpacing(normalized, "padding")
  normalizeSpacing(normalized, "margin")

  Object.entries(normalized).forEach(([key, value]) => {
    if (value === undefined) return

    const cssKey = key.replace(/[A-Z]/g, m => "-" + m.toLowerCase())
    lines.push(`  ${cssKey}: ${value};`)
  })

  return lines
}

export function buildCss(page) {
  const blocks = []
  const pageSelector = `.page-${page.id}`
  const pageData = page?.data ?? {}
  const sections = pageData?.sections ?? []

  const pageLines = buildCssLines(pageData.styles ?? {})

  if (pageLines.length > 0) {
    blocks.push(`${pageSelector} {\n${pageLines.join("\n")}\n}`)
  }

  sections.forEach(section => {
    const sectionSelector = `${pageSelector} .${section.className}`
    const sectionLines = buildCssLines(section.styles ?? {})

    if (sectionLines.length > 0) {
      blocks.push(`${sectionSelector} {\n${sectionLines.join("\n")}\n}`)
    }

    const elements = section.elements ?? []

    elements.forEach(element => {
      const elementSelector = `${pageSelector} .${section.className} .${element.className}`
      const elementLines = buildCssLines(element.styles ?? {})

      if (elementLines.length > 0) {
        blocks.push(`${elementSelector} {\n${elementLines.join("\n")}\n}`)
      }
    })
  })

  return blocks.join("\n\n") + "\n"
}