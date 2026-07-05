import { useState } from "react";
import "./App.css";
import ScanAndTag from "./components/ScanAndTag";
import BatchRun from "./components/BatchRun";
import SeriesGenerator from "./components/SeriesGenerator";
import DirectLabel from "./components/DirectLabel";

const JOBS = [
  { code: "WO-01", name: "Scan & Tag", Component: ScanAndTag },
  { code: "WO-02", name: "Batch Run", Component: BatchRun },
  { code: "WO-03", name: "Series Gen", Component: SeriesGenerator },
  { code: "WO-04", name: "Direct Label", Component: DirectLabel },
];

function App() {
  const [active, setActive] = useState(0);
  const ActiveComponent = JOBS[active].Component;

  return (
    <div className="desk">
      <header className="header">
        <div className="header__badge">DISPATCH DESK</div>
        <h1 className="header__title">
          OCR<span>QR</span>
        </h1>
        <p className="header__subtitle">
          Scan a tag, mint a QR. Run a stack of them into a printable sheet,
          or walk a seed code through a series when there's no photo to take.
        </p>
      </header>

      <nav className="tabs">
        {JOBS.map((job, i) => (
          <button
            key={job.code}
            className={`tab${i === active ? " tab--active" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="tab__code">{job.code}</span>
            {job.name}
          </button>
        ))}
      </nav>

      <ActiveComponent />

      <footer className="footer">OCRQR · dispatch desk</footer>
    </div>
  );
}

export default App;
