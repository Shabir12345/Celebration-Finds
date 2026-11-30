import { ImageResponse } from "next/og";

// Default social-share image for every page (replaces a missing /og-image.jpg).
export const alt = "Celebration Finds: personalized party favors, handmade in the GTA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #FDFBF7 0%, #F2D8D5 100%)",
          color: "#2D2B2A",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#1A4338", textTransform: "uppercase" }}>Celebration Finds</div>
        <div style={{ fontSize: 76, lineHeight: 1.1, marginTop: 24, maxWidth: 950 }}>Personalized favors your guests will keep.</div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#5C5856" }}>
          Perfume · Chocolate · Candle favors — free design proof in 24 hours
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 26, color: "#FFFFFF", background: "#1A4338", padding: "14px 28px", borderRadius: 999, alignSelf: "flex-start" }}>
          celebrationfinds.com
        </div>
      </div>
    ),
    size,
  );
}
