'use client'

import dynamic from 'next/dynamic'

/**
 * The carousel in its own chunk. Still server-rendered (the quotes are content
 * and must be in the HTML); only its client code is split from the page
 * bundle. `next/dynamic` has to be called from a client module for the split
 * to happen, hence this wrapper.
 */
export const TestimonialCarousel = dynamic(() =>
  import('./testimonial-carousel').then((m) => m.TestimonialCarousel),
)
