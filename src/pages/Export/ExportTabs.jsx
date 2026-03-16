export const MODES = ["css", "html", "tw"];

export default function ExportTabs({ mode, setMode }) {
  return (
    <div className="export-tabs">
      {MODES.map(modeOption => (
        <button
          key={modeOption}
          className={mode === modeOption ? "active" : ""}
          onClick={() => setMode(modeOption)}
        >
          {modeOption.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
