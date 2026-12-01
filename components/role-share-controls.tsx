"use client"

import { useState } from "react"
import { Copy, Check, Mail } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import { SITE_URL } from "@/lib/site-config"

interface RoleShareControlsProps {
  /** Relative path, e.g. "/opportunities/cybersecurity-architect" — resolved against the canonical production origin. */
  roleUrl: string
  roleTitle?: string
}

/** Public opportunity-link sharing; this does not confer live-vacancy status. */
export function RoleShareControls({ roleUrl, roleTitle = "ION Talent opportunity" }: RoleShareControlsProps) {
  const [copied, setCopied] = useState(false)

  function getAbsoluteUrl() {
    return new URL(roleUrl, SITE_URL).toString()
  }

  async function handleCopyLink() {
    trackEvent("role_copy_link")
    const url = getAbsoluteUrl()
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Clipboard API can be unavailable (older browsers, permissions) —
      // fail quietly rather than showing a broken "copied" confirmation.
      return
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2500)
  }

  const linkedInShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getAbsoluteUrl())}`

  const whatsAppShareHref = `https://wa.me/?text=${encodeURIComponent(getAbsoluteUrl())}`

  const emailSubject = `${roleTitle} | ION Talent`
  const emailBody = `Thought you might be interested in this opportunity from ION Talent:\r\n\r\n${roleTitle}\r\n${getAbsoluteUrl()}`
  const emailShareHref = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
      <a
        href={linkedInShareHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("role_share_linkedin")}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#0A66C2] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004182] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A66C2] focus-visible:ring-offset-2"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true" focusable="false">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V8.998h3.414v1.561h.046a3.74 3.74 0 0 1 3.367-1.85c3.602 0 4.269 2.37 4.269 5.455v6.288zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V8.998h3.564v11.454zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.454C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
        </svg>
        Share on LinkedIn
      </a>

      <a
        href={whatsAppShareHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#087E59] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#075E54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087E59] focus-visible:ring-offset-2"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true" focusable="false">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.199 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.004 21.8h-.004a9.87 9.87 0 0 1-5.031-1.377l-.361-.214-3.741.981.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.265C2.123 6.47 6.556 2.04 12.008 2.04a9.82 9.82 0 0 1 6.99 2.897 9.825 9.825 0 0 1 2.893 6.99c-.003 5.445-4.436 9.875-9.887 9.875m8.413-18.28A11.815 11.815 0 0 0 12.004 0C5.45 0 .117 5.332.114 11.884c0 2.095.547 4.14 1.588 5.945L.014 24l6.31-1.655a11.88 11.88 0 0 0 5.676 1.445h.005c6.551 0 11.885-5.332 11.888-11.884a11.82 11.82 0 0 0-3.476-8.384" />
        </svg>
        Share on WhatsApp
      </a>

      <a
        href={emailShareHref}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ion-teal focus-visible:ring-offset-2"
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        Share by Email
      </a>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-ion-teal bg-teal-50 px-3.5 py-2 text-xs font-semibold text-ion-teal-dark transition-colors hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ion-teal focus-visible:ring-offset-2"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-ion-teal" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        Copy Link
      </button>

      <span role="status" aria-live="polite" className="text-xs font-medium text-ion-teal-dark">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  )
}
