import { ImageResponse } from "next/og";

// App icon / logo used by browsers, Google and the LocalBusiness schema.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1A4338",
          color: "#D4AF37",
          fontSize: 100,
          fontFamily: "Georgia, serif",
          borderRadius: 0,
        }}
      >
        CF
      </div>
    ),
    size,
  );
}
