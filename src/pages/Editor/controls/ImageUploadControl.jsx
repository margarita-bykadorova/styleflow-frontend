import React from "react"
import { uploadImage } from "../../../api"

export default function ImageUploadControl({ attrs, onPatch }) {
  const inputRef = React.useRef(null)
  const [fileName, setFileName] = React.useState("")
  const [uploading, setUploading] = React.useState(false)

  async function handleChange(e) {
    setUploading(true)

    const file = e.target.files?.[0]
    if (!file) return

    setFileName(file.name)
    const { url } = await uploadImage(file)

    onPatch({
      attrs: { ...attrs, src: url }
    })

    setUploading(false)
  }

  return (
    <div className="field">
      <label>Upload image</label>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        style={{ display: "none" }}
      />

      <input
        type="text"
        readOnly
        disabled={uploading}
        placeholder="Choose file..."
        value={uploading ? "Uploading..." : fileName}
        onClick={() => inputRef.current?.click()}
      />
    </div>
  )
}
