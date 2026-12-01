/**
 * Verified, site-wide constants. Centralised here so every component and
 * metadata block references the same value instead of each hard-coding its
 * own copy that could drift out of sync.
 */

/** Canonical production origin, no trailing slash. */
export const SITE_URL = "https://www.iontalentgroup.com"

/** One preview image for About and opportunity details, including square thumbnail crops. */
export const SOCIAL_PREVIEW_PATH = "/opengraph-image?v=5"
export const SOCIAL_PREVIEW_IMAGE = {
  url: `${SITE_URL}${SOCIAL_PREVIEW_PATH}`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "ION Talent official wordmark",
}

/** Public referral page — the only URL ever included in referral sharing actions. */
export const REFERRAL_PAGE_PATH = "/refer"
export const REFERRAL_PAGE_URL = `${SITE_URL}${REFERRAL_PAGE_PATH}`

/** Verified ION Talent LinkedIn company page. */
export const LINKEDIN_COMPANY_URL = "https://www.linkedin.com/company/iontalent"

/** Verified single-event Calendly booking link — the only Calendly URL used anywhere on the site. */
export const CALENDLY_URL = "https://calendly.com/ki-iontalentgroup/ion-talent-search-discussion"

/** Fixed referral-reward messaging, reused verbatim across the homepage section, the referral page and sharing actions. */
export const REFERRAL_REWARD_MESSAGE =
  "Know a company that's hiring? ION Talent offers referral rewards of up to US$5,000 when a genuine introduction becomes a new client and leads to a successful placement."

/** Gated salary guide landing page. */
export const SALARY_GUIDE_PAGE_PATH = "/salary-guide"
export const SALARY_GUIDE_PAGE_URL = `${SITE_URL}${SALARY_GUIDE_PAGE_PATH}`

/** Public, static PDF asset — served directly, never proxied through an API route. */
export const SALARY_GUIDE_PDF_PATH = "/resources/ion-talent-uae-saudi-salary-hiring-guide-2027.pdf"
export const SALARY_GUIDE_PDF_URL = `${SITE_URL}${SALARY_GUIDE_PDF_PATH}`

/**
 * Google Analytics 4 measurement ID. Loaded with Consent Mode v2 (denied by
 * default), so nothing is stored until a visitor accepts analytics cookies.
 * Override with NEXT_PUBLIC_GA_MEASUREMENT_ID; set it to "off" to disable.
 */
const GA_ID_ENV = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
export const GA_MEASUREMENT_ID = GA_ID_ENV === "off" ? "" : GA_ID_ENV || "G-4QYLE5KM0R"

/**
 * Microsoft Clarity project ID. The Clarity tag is injected only after the
 * visitor grants analytics consent. Set the public environment value to
 * "off" to disable it without changing the consent UI.
 */
const CLARITY_ID_ENV = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID
export const CLARITY_PROJECT_ID = CLARITY_ID_ENV === "off" ? "" : CLARITY_ID_ENV || "zfiutjoe5i"
