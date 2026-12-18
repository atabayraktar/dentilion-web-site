import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Dentilion";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const tagline: Record<string, string> = {
  tr: "Çanakkale Ağız ve Diş Sağlığı Polikliniği",
  en: "Oral and Dental Health Clinic · Çanakkale",
  de: "Zahnklinik · Çanakkale",
};

/* The real logo (rendered from components/Logo.tsx, white ink + aqua mark) centred on the stage indigo,
   so WhatsApp's square crop still shows the whole mark. */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "assets/og-logo.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34, background: "#14123F" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={620} height={349} alt="" />
        <div style={{ fontSize: 34, color: "#A9A8C6", letterSpacing: 0.5 }}>{tagline[locale] ?? tagline.tr}</div>
      </div>
    ),
    size,
  );
}
