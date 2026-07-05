export default function StatusNote({ busyText, error }) {
  if (error) return <div className="note note--error">{error}</div>;
  if (busyText) return <div className="note note--busy">{busyText}</div>;
  return null;
}
