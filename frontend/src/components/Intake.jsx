import { useRef, useState } from "react";

export default function Intake({ label, multiple = false, onFiles, fileNames }) {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files || []);
    if (files.length) onFiles(multiple ? files : [files[0]]);
  }

  function handleChange(e) {
    const files = Array.from(e.target.files || []);
    if (files.length) onFiles(multiple ? files : [files[0]]);
  }

  return (
    <div
      className={`intake${dragOver ? " intake--active" : ""}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
    >
      <div className="intake__label">{label}</div>
      {fileNames?.length ? (
        <div className="intake__filename">
          {fileNames.length === 1
            ? fileNames[0]
            : `${fileNames.length} files selected`}
        </div>
      ) : null}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleChange}
        style={{ display: "none" }}
      />
    </div>
  );
}
