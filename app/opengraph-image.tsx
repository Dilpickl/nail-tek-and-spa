import { ImageResponse } from "next/og";

import { business } from "@/lib/config/salonData";

export const alt = `${business.name}, nail salon in Algonquin, IL`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "edge";

/** Link-preview card for Facebook, iMessage, Google, etc. */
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
          padding: 80,
          background: "#FBF8F4",
          color: "#111111",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, textTransform: "uppercase", color: "#6B6B66" }}>
          {`Nail salon · ${business.locationLabel}`}
        </div>
        <div style={{ fontSize: 110, marginTop: 24, fontFamily: "serif" }}>{business.name}</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#C7826F" }}>
          Nails · Pedicures · Waxing · Lashes · Walk-ins welcome
        </div>
        <div style={{ fontSize: 32, marginTop: 48 }}>
          {`Rated ${business.googleRating} on Google · ${business.phone}`}
        </div>
      </div>
    ),
    size
  );
}
