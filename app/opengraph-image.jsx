import { ImageResponse } from "next/og";

export const alt = "Laskar Full Home Deep Cleaning";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0F5132", color: "white" }}>
        <div style={{ display: "flex", fontSize: 130, fontWeight: 700 }}>Laskar</div>
        <div style={{ display: "flex", fontSize: 52, color: "#F7C62F" }}>Full Home Deep Cleaning</div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 40 }}>Narsingi · Manikonda · Kokapet, Hyderabad</div>
      </div>
    ),
    size
  );
}
