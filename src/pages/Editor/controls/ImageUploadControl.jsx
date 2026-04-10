import React from "react"
import { AuthContext } from "../../../context/AuthContext"
import { uploadImage } from "../../../api"

export default function ImageUploadControl({ attrs, onPatch }) {
  const inputRef = React.useRef(null)
  const [fileName, setFileName] = React.useState("")
  const [uploading, setUploading] = React.useState(false)
  const [error, setError] = React.useState("")
  const { authRequest } = React.useContext(AuthContext)

  async function handleChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("")

    try {
      setFileName(file.name);
      const result = await authRequest((token) => uploadImage(file, token));

      if (result.error || !result.data?.url) {
        setError(result.error?.message || "Upload failed");
        return;
      }

      onPatch({ attrs: { ...attrs, src: result.data.url } });

      setFileName("")

    } finally {
      setUploading(false);
    }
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

      {error && <p className="field-error">{error}</p>}
    </div>
  )
}
