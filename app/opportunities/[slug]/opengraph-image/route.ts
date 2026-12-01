import { ImageResponse } from "next/og"
import { createElement as h } from "react"
import { opportunities } from "@/lib/opportunities"
import { ION_LOGO_SRC } from "@/lib/social-logo"

export const runtime = "nodejs"
const WIDTH = 1200
const HEIGHT = 630
const countries: Record<string, string> = {
  Dubai: "UAE", "Abu Dhabi": "UAE", Sharjah: "UAE",
  Riyadh: "Saudi Arabia", Jeddah: "Saudi Arabia", Dammam: "Saudi Arabia", "Al Khobar": "Saudi Arabia",
  Doha: "Qatar", Muscat: "Oman", Manama: "Bahrain",
  London: "United Kingdom", Amsterdam: "Netherlands", Frankfurt: "Germany", Singapore: "Singapore",
}

// Preserve a common visual identity for live and talent-network roles.
// Keep the core information in the centre for square thumbnail crops.
export function GET(_request: Request, { params }: { params: { slug: string } }) {
  const role = opportunities.find((item) => item.slug === params.slug)
  if (!role) return new Response("Not found", { status: 404 })
  const location = countries[role.locationLabel] ? `${role.locationLabel}, ${countries[role.locationLabel]}` : role.locationLabel
  const titleSize = role.title.length > 75 ? 38 : role.title.length > 55 ? 44 : role.title.length > 35 ? 50 : 60
  const tag = (text: string, primary: boolean) => h("div", {
    style: { display: "flex", fontSize: 17, fontWeight: 700, padding: "7px 11px", backgroundColor: primary ? "#19B8B4" : "#37366C", color: primary ? "#102047" : "#FFFFFF", borderRadius: 4 },
  }, text)
  const artwork = h("div", {
    style: { display: "flex", flexDirection: "column", width: "100%", height: "100%", color: "white", backgroundColor: "#15183C", backgroundImage: "linear-gradient(135deg, #131A36 0%, #302B73 55%, #125E71 100%)", position: "relative" },
  },
    h("div", { style: { display: "flex", position: "absolute", top: 0, left: 0, width: 9, height: 550, backgroundColor: "#19B8B4" } }),
    h("div", { style: { display: "flex", position: "absolute", top: 42, right: 42, width: 72, height: 72, borderTop: "4px solid #7466DF", borderRight: "4px solid #7466DF" } }),
    h("div", { style: { display: "flex", flexDirection: "column", alignSelf: "center", width: 590, height: 550, padding: "30px 12px 22px", position: "relative" } },
      h("img", { src: ION_LOGO_SRC, width: 540, height: 111, alt: "ION Talent", style: { objectFit: "contain" } }),
      h("div", { style: { display: "flex", gap: 12, marginTop: 24, alignItems: "center" } }, tag("CAREER OPPORTUNITY", true), tag(role.employmentTypes[0] || role.employmentLabel, false)),
      h("div", { style: { display: "flex", marginTop: 24, width: 64, height: 5, backgroundColor: "#19B8B4" } }),
      h("div", { style: { display: "flex", flex: 1, alignItems: "center", fontSize: titleSize, fontWeight: 800, lineHeight: 1.1, letterSpacing: "-1px", overflow: "hidden" } }, role.title),
      h("div", { style: { display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 500, marginBottom: 18 } },
        h("svg", { width: 22, height: 28, viewBox: "0 0 24 30", fill: "none" },
          h("path", { d: "M12 28S2 17 2 11a10 10 0 1 1 20 0c0 6-10 17-10 17Z", fill: "#19B8B4" }),
          h("circle", { cx: 12, cy: 11, r: 3.5, fill: "#192B50" })),
        location),
    ),
    h("div", { style: { display: "flex", height: 80, width: "100%", backgroundColor: "#0FA3A1", color: "#102047", justifyContent: "center", alignItems: "center" } },
      h("div", { style: { display: "flex", width: 566, justifyContent: "space-between", alignItems: "center" } },
        h("div", { style: { display: "flex", flexDirection: "column" } },
          h("div", { style: { display: "flex", fontSize: 15, fontWeight: 700, letterSpacing: "2px" } }, "EXPLORE OPPORTUNITIES"),
          h("div", { style: { display: "flex", fontSize: 30, fontWeight: 800 } }, "iontalentgroup.com")),
        h("div", { style: { display: "flex", borderRadius: 25, backgroundColor: "#102047", color: "white", width: 50, height: 50, alignItems: "center", justifyContent: "center", fontSize: 27 } }, "→"),
      ),
    ),
  )
  return new ImageResponse(artwork, { width: WIDTH, height: HEIGHT, headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400" } })
}
