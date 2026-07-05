import { useState } from "react";
import { scanSingle, extractErrorMessage } from "../api";
import Intake from "./Intake";
import Sticker from "./Sticker";
import StatusNote from "./StatusNote";

export default function ScanAndTag() {
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function handleRun() {
    if (!file) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const data = await scanSingle(file);
      setResult(data);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div>
        <p className="panel__section-label">Intake — one item</p>
        <div className="field">
          <label>Photo of the tag or label</label>
          <Intake
            label="Drop an image or click to browse"
            onFiles={(files) => setFile(files[0])}
            fileNames={file ? [file.name] : []}
          />
        </div>
        <button
          className="btn btn--primary btn--full"
          onClick={handleRun}
          disabled={!file || busy}
        >
          {busy ? "Reading tag…" : "Scan & generate QR"}
        </button>
      </div>

      <div>
        <p className="panel__section-label">Output</p>
        <StatusNote
          busyText={busy ? "Running OCR and rendering the QR…" : ""}
          error={error}
        />
        {result ? (
          <Sticker
            text={result.text}
            qrBase64={result.qrBase64}
            filename="scan-tag.png"
          />
        ) : !busy && !error ? (
          <div className="output-empty">
            The extracted text and its QR label will show up here.
          </div>
        ) : null}
      </div>
    </div>
  );
}
