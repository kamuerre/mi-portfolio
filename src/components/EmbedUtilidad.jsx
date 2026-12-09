import { useEffect } from "react";

export default function EmbedUtilidad({ src, title, maxWidth = "720px", minHeight = "760px" }) {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);

    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
        padding: "1rem 0",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <iframe
        src={src}
        title={title}
        allow="clipboard-write"
        style={{
          width: "100%",
          maxWidth,
          minHeight,
          border: "none",
          borderRadius: "16px",
          backgroundColor: "#020617",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.35)",
        }}
      />
    </div>
  );
}
