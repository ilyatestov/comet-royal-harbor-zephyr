import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

export const Route = createFileRoute("/")({ component: Home });

function useCoverHref() {
  const [href, setHref] = useState("vnedri.jpg");
  useEffect(() => {
    const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
    setHref(prefix ? `${prefix}/vnedri.jpg` : "/vnedri.jpg");
  }, []);
  return href;
}

function Home() {
  const href = useCoverHref();
  return (
    <main style={{ background: "#ffffff", color: "#111111", minHeight: "100vh", margin: 0, padding: "28px 16px 48px", fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
      <h1 style={{ fontSize: 28, margin: "0 0 8px" }}>ВНЕДРИ ИИ</h1>
      <p style={{ margin: "0 0 18px", fontSize: 14 }}>Обложка 3000×3000, JPG</p>
      <a
        href={href}
        download="VNEDRI_3000.jpg"
        data-dl=""
        style={{ display: "inline-block", background: "#111111", color: "#ffffff", textDecoration: "none", fontWeight: 800, fontSize: 18, padding: "16px 28px", marginBottom: 20 }}
      >
        СКАЧАТЬ ОБЛОЖКУ
      </a>
      <div>
        <img
          src={href}
          data-cover=""
          alt="Обложка ВНЕДРИ ИИ"
          style={{ width: "min(92vw, 640px)", height: "auto", display: "inline-block" }}
        />
      </div>
    </main>
  );
}
