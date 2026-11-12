import { groq } from 'next-sanity'

export const ALL_PROGRAMMES_QUERY = groq`
  *[_type == "programme"] | order(order asc, _createdAt asc) {
    _id,
    title,
    slug,
    shortDescription,
    date,
    "coverPhoto": photos[0],
    "photoCount": count(photos)
  }
`

export const PROGRAMME_BY_SLUG_QUERY = groq`
  *[_type == "programme" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    shortDescription,
    fullDescription,
    date,
    photos
  }
`
