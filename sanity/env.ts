export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-10-01'
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || ''

/**
 * The whole site renders from local fallback content until a Sanity project id
 * is present. That keeps `npm run dev` working with zero configuration and lets
 * the CMS take over the moment credentials land in .env.local.
 */
export const cmsEnabled = Boolean(projectId)
