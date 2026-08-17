import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

/**
 * Sanity webhook target: POST here from the CMS to refresh the site instantly
 * instead of waiting for the 60s ISR window.
 *
 * Sanity → API → Webhooks → URL: https://<your-domain>/api/revalidate
 * Secret must match SANITY_REVALIDATE_SECRET.
 */
export async function POST(req: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ _type: string }>(
      req,
      process.env.SANITY_REVALIDATE_SECRET,
    )

    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }
    if (!body?._type) {
      return NextResponse.json({ message: 'Missing _type' }, { status: 400 })
    }

    // Next 16 requires an explicit cache-life profile alongside the tag.
    revalidateTag(body._type, 'max')
    return NextResponse.json({ revalidated: true, type: body._type })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ message }, { status: 500 })
  }
}
