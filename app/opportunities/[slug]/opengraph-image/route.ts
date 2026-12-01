import { opportunities } from "@/lib/opportunities"
import { GET as renderBrandImage } from "@/app/opengraph-image/route"

export const runtime = "nodejs"

// Keep existing opportunity image URLs working, using the exact same artwork as the homepage.
export function GET(_request: Request, { params }: { params: { slug: string } }) {
  const role = opportunities.find((item) => item.slug === params.slug)
  if (!role) return new Response("Not found", { status: 404 })
  return renderBrandImage()
}
