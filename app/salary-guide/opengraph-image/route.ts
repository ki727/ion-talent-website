import { GET as renderBrandImage } from "@/app/opengraph-image/route"

export const runtime = "edge"

// Preserve old image URLs while rendering the same approved brand image.
export function GET() {
  return renderBrandImage()
}
