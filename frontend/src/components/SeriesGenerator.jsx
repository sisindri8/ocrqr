import { useState } from "react";
import { generateSeries, extractErrorMessage } from "../api";
import StatusNote from "./StatusNote";

const DIRECTIONS = ["RIGHT", "LEFT", "UP", "DOWN"];

export default function SeriesGenerator() {
  const [seed, setSeed] = useState("AB-CD-EF-05-C");
  const [steps, setSteps] = useState(5);
  const [direction, setDirection] = useState("RIGHT");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [ticket, setTicket] = useState(null);

  async function handleRun() {
    setBusy(true);
    setError("");
    setTicket(null);
    try {
      const blob = await generateSeries(seed, Number(steps), direction);
      const url = URL.createObjectURL(blob);
      setTicket({ url, count: Number(steps) });
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <div>
        <p className="panel__section-label">Seed & walk</p>
        <div className="field">
          <label>Seed code</label>
          <input
            className="input"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="AB-CD-EF-05-C"
          />
          <span className="hint">
            Format: prefix-prefix-prefix-number-letter. RIGHT/LEFT step the
            letter, UP/DOWN step the number.
          </span>
        </div>
        <div className="direction-grid">
          <div className="field">
            <label>Steps</label>
            <input
              className="input"
              type="number"
              min="1"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Direction</label>
            <select value={direction} onChange={(e) => setDirection(e.target.value)}>
              {DIRECTIONS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          className="btn btn--primary btn--full"
          onClick={handleRun}
          disabled={!seed || !steps || busy}
        >
          {busy ? "Walking series…" : "Generate series & build PDF"}
        </button>
      </div>

      <div>
        <p className="panel__section-label">Output</p>
        <StatusNote
          busyText={busy ? "Stepping through the sequence…" : ""}
          error={error}
        />
        {ticket ? (
          <div className="ticket">
            <p className="ticket__count">{ticket.count}</p>
            <p className="ticket__meta">labels generated, {direction.toLowerCase()} from {seed}</p>
            <a
              className="btn btn--primary btn--full"
              href={ticket.url}
              download="series-labels.pdf"
            >
              Download PDF
            </a>
          </div>
        ) : !busy && !error ? (
          <div className="output-empty">
            The generated run of labels will be ready for download here.
          </div>
        ) : null}
      </div>
    </div>
  );
}
