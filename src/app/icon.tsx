import { ImageResponse } from "next/og";

// App icon / logo used by browsers, Google and the LocalBusiness schema.
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 300,
          fontFamily: "Georgia, serif",
          borderRadius: 96,
        }}
      >
        CF
      </div>
    ),
    size,
  );
}
