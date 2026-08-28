import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}, ${SITE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// `output: export` needs this stated explicitly, or the route is treated as
// dynamic and the build refuses to emit it.
export const dynamic = "force-static";

/**
 * The card is the page's first frame: ground colour, the lattice, the accent
 * rule, and the positioning line. Deliberately no photograph — there isn't one
 * on the site either.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090A",
          backgroundImage: "radial-gradient(#23262B 1.5px, transparent 1.5px)",
          backgroundSize: "40px 40px",
          padding: "64px",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 14, height: 14, backgroundColor: "#CCFF00" }} />
          <div
            style={{
              color: "#878C95",
              fontSize: 24,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            {`${SITE.name} / ${SITE.role}`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#ECEDED",
              fontSize: 88,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.02,
              maxWidth: 940,
            }}
          >
            I build AI agents, automation, and products.
          </div>
          <div style={{ display: "flex", height: 3, backgroundColor: "#CCFF00", marginTop: 40 }} />
          <div style={{ color: "#878C95", fontSize: 28, marginTop: 28 }}>
            {`From enterprise AWS to App Store. ${SITE.location}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
