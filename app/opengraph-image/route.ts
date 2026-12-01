import { ImageResponse } from "next/og"
import { createElement as h } from "react"
import { ION_LOGO_SRC } from "@/lib/social-logo"

export const runtime = "edge"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "ION Talent official wordmark"

/** Clean, site-wide ION preview. The wordmark is sized for LinkedIn's compact card and square crops. */
export function GET() {
  return new ImageResponse(
    h(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#FFFFFF",
        },
      },
      h("img", {
        src: ION_LOGO_SRC,
        width: 580,
        height: 119,
        alt: "ION Talent",
        style: { objectFit: "contain" },
      }),
    ),
    {
      ...size,
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400" },
    },
  )
}
