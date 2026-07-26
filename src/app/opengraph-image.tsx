import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "80px",
        backgroundColor: "#0b0c0e",
        backgroundImage:
          "radial-gradient(circle at 80% 20%, rgba(201,162,75,0.22), transparent 55%)",
      }}
    >
      <div
        style={{
          fontSize: 28,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: "#C9A24B",
          marginBottom: 28,
        }}
      >
        Suman
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          color: "#F6F5F2",
          lineHeight: 1.1,
          maxWidth: 900,
        }}
      >
        Strategic Solutions. Building Careers. Creating Brands.
      </div>
      <div style={{ fontSize: 26, color: "rgba(246,245,242,0.6)", marginTop: 32 }}>
        Business Consulting · Career Strategy · Resume Writing · Brand &amp; Web Design
      </div>
    </div>,
    { ...size }
  );
}
