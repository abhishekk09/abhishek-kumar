import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile, stats } from "./_data/resume";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), "public/og-headshot.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #07090d 0%, #121722 60%, #2a2112 100%)",
          color: "#fff",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 22, letterSpacing: 4, color: "#f0b45a", textTransform: "uppercase" }}>
              Portfolio
            </div>
            <div style={{ fontSize: 76, fontWeight: 700, marginTop: 18, letterSpacing: -2 }}>{profile.name}</div>
            <div style={{ fontSize: 36, color: "#f0b45a", marginTop: 8 }}>{profile.role}</div>
            <div style={{ fontSize: 26, color: "#94a3b8", marginTop: 14 }}>
              React Native · React · Next.js · Node.js · AWS
            </div>
          </div>
          <div style={{ display: "flex", gap: 48 }}>
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 48, fontWeight: 700 }}>{s.value}</div>
                <div style={{ fontSize: 20, color: "#94a3b8", maxWidth: 220 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={photoSrc}
            width={300}
            height={300}
            alt=""
            style={{ borderRadius: 32, border: "4px solid rgba(240,180,90,0.6)", objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
