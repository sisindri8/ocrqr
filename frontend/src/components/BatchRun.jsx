import { useState } from "react";
import { scanBatch, extractErrorMessage } from "../api";
import Intake from "./Intake";
import StatusNote from "./StatusNote";

export default function BatchRun() {
  const [files, setFiles] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState(null);

  async function handleRun() {
    if (!files.length) return;
    setBusy(true);
    setError("");
    setTicket(null);
    try {
      const blob = await scanBatch(files);
      const url = URL.createObjectURL(blob);
      setTicket({ url, count: files.length });
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div>
        <p className="panel__section-label">Intake — multiple items</p>
        <div className="field">
          <label>Photos of each tag or label</label>
          <Intake
            label="Drop images or click to browse"
            multiple
            onFiles={(fs) => setFiles(fs)}
            fileNames={files.map((f) => f.name)}
          />
          <span className="hint">
            Each image is scanned and turned into its own QR code, then
            bundled into one PDF sheet.
          </span>
        </div>
        <button
          className="btn btn--primary btn--full"
          onClick={handleRun}
          disabled={!files.length || busy}
        >
          {busy ? "Processing batch…" : "Run batch & build PDF"}
        </button>
      </div>

      <div>
        <p className="panel__section-label">Output</p>
        <StatusNote
          busyText={busy ? "Scanning each item and assembling the sheet…" : ""}
          error={error}
        />
        {ticket ? (
          <div className="ticket">
            <p className="ticket__count">{ticket.count}</p>
            <p className="ticket__meta">labels bundled into one PDF</p>
            <a
              className="btn btn--primary btn--full"
              href={ticket.url}
              download="batch-labels.pdf"
            >
              Download PDF
            </a>
          </div>
        ) : !busy && !error ? (
          <div className="output-empty">
            The finished label sheet will be ready for download here.
          </div>
        ) : null}
      </div>
    </div>
  );
}
