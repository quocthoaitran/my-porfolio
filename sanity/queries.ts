import { groq } from 'next-sanity'

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  name, role, initials, location, timezone, email, phone, phoneHref,
  github, linkedin, availability, avatar,
  headlineLead, headlineAccent, headlineTail, intro,
  stats[]{ label, value },
  stack,
  seoTitle, seoDescription, seoKeywords, siteUrl, seoLinks,
  "resumeUrl": resume.asset->url,
  "ogImage": ogImage.asset->url
}`

export const projectsQuery = groq`*[_type == "project"] | order(order asc, _createdAt asc){
  _id, title, meta, description, tech, url, layout, order,
  cover, "coverAlt": cover.alt, coverUrl
}`

export const capabilitiesQuery = groq`*[_type == "capability"] | order(order asc, _createdAt asc){
  _id, title, description, icon, accent, tags, featured, order
}`

export const experienceQuery = groq`*[_type == "experience"] | order(order asc, _createdAt asc){
  _id, role, period, current, description, accent, order
}`

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc, _createdAt asc){
  _id, quote, author, context, initials, avatar, accent, order
}`

export const pricingQuery = groq`*[_type == "pricingTier"] | order(order asc, _createdAt asc){
  _id, title, tagline, price, unit, features, ctaLabel, highlighted, badge, accent, order
}`
