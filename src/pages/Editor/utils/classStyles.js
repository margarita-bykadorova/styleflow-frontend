export function getEmptyClassStyle() {
  return {
    styles: {},
    tw: {},
  }
}

export function addClassStyle(page, className) {
  if (!className) return page

  const currentClassStyles = page.data?.classStyles ?? {}

  if (currentClassStyles[className]) return page

  return {
    ...page,
    data: {
      ...page.data,
      classStyles: {
        ...currentClassStyles,
        [className]: getEmptyClassStyle(),
      },
    },
  }
}

export function updateClassStyle(page, className, patch) {
  if (!className) return page

  const currentClassStyles = page.data?.classStyles ?? {}
  const currentClassStyle = currentClassStyles[className] ?? getEmptyClassStyle()

  return {
    ...page,
    data: {
      ...page.data,
      classStyles: {
        ...currentClassStyles,
        [className]: {
          styles: {
            ...(currentClassStyle.styles ?? {}),
            ...(patch.styles ?? {}),
          },
          tw: {
            ...(currentClassStyle.tw ?? {}),
            ...(patch.tw ?? {}),
          },
        },
      },
    },
  }
}
