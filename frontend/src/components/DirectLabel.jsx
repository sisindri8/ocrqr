import { useState } from "react";
import { labelFromText, extractErrorMessage } from "../api";
import Sticker from "./Sticker";
import StatusNote from "./StatusNote";

export default function DirectLabel() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function handleRun() {
    if (!text.trim()) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const data = await labelFromText(text.trim());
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
        <p className="panel__section-label">Direct entry — skip OCR</p>
        <div className="field">
          <label>Text to encode</label>
          <input
            className="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="e.g. RACK-14-B, or a URL"
          />
          <span className="hint">
            Use this when you already know the code and don't need to scan a
            photo first.
          </span>
        </div>
        <button
          className="btn btn--primary btn--full"
          onClick={handleRun}
          disabled={!text.trim() || busy}
        >
          {busy ? "Printing label…" : "Generate QR"}
        </button>
      </div>

      <div>
        <p className="panel__section-label">Output</p>
        <StatusNote busyText={busy ? "Rendering the QR…" : ""} error={error} />
        {result ? (
          <Sticker
            text={result.text}
            qrBase64={result.qrBase64}
            filename="direct-label.png"
          />
        ) : !busy && !error ? (
          <div className="output-empty">
            Your QR label will show up here, ready to download.
          </div>
        ) : null}
      </div>
    </div>
  );
}
