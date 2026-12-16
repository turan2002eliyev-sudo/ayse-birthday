import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

// Açın: https://SAYTINIZ.vercel.app/#qr
export default function QrTool() {
  const [url, setUrl] = useState(window.location.origin);
  const box = useRef<HTMLDivElement>(null);
  const bad = /localhost|127\.0\.0\.1|192\.168\.|example|placeholder/i.test(url) || !/^https:\/\//.test(url);
  const download = () => {
    const cv = box.current?.querySelector("canvas");
    if (!cv) return;
    const a = document.createElement("a");
    a.href = cv.toDataURL("image/png");
    a.download = "ayse-qr.png";
    a.click();
  };
  return (
    <main className="screen qr">
      <h2 className="title">QR kod</h2>
      <input className="url" value={url} onChange={(e) => setUrl(e.target.value.trim())} aria-label="Sayt ünvanı" />
      {bad && <p className="warn">Bu ünvan real Vercel https ünvanı deyil. QR kodu yalnız canlı ünvanla yükləyin.</p>}
      <div ref={box} className="qrbox"><QRCodeCanvas value={url} size={1024} level="H" marginSize={4} style={{ width: 260, height: 260 }} /></div>
      <button className="btn" onClick={download} disabled={bad}>PNG yüklə (1024×1024)</button>
    </main>
  );
}
