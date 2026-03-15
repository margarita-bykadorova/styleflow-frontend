export function applyToken({ token, prop, map, styles, tw, onPatch }) {
  if (token === "") {
    onPatch({
      styles: { ...styles, [prop]: undefined },
      tw: { ...tw, [prop]: undefined }
    })
    return
  }

  onPatch({
    styles: { ...styles, [prop]: map[token] },
    tw: { ...tw, [prop]: token }
  })
}