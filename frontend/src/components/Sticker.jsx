export default function Sticker({ text, qrBase64, filename = "label.png" }) {
  function download() {
    const a = document.createElement("a");
    a.href = qrBase64;
    a.download = filename;
    a.click();
  }

  function copyText() {
    navigator.clipboard?.writeText(text);
  }

  return (
    <div className="sticker">
      <div className="sticker__stamp">READY</div>
      <img src={qrBase64} alt="Generated QR code" />
      <div className="sticker__text">{text}</div>
      <div className="sticker__actions">
        <button className="btn btn--primary" onClick={download}>
          Download PNG
        </button>
        <button className="btn btn--ghost" onClick={copyText}>
          Copy text
        </button>
      </div>
    </div>
  );
}
