import { ImageResponse } from "next/og";
import { metaDict, toLang } from "./metadata";

export const alt = "Michał Białek";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const m = metaDict[toLang(raw)];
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
          background: "#37353e",
          color: "#d3dad9",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700, color: "#ffffff" }}>
          Michał Białek
        </div>
        <div style={{ fontSize: 48, marginTop: 20, color: "#f8c471" }}>
          {m.jobTitle}
        </div>
        <div style={{ fontSize: 32, marginTop: 60, color: "#bcc3ce" }}>
          misterwhite.pl
        </div>
      </div>
    ),
    size
  );
}
