import { useLocation } from 'react-router'
import { site } from '../config/site'
import {
  breadcrumbJsonLd,
  canonicalUrl,
  getPageSeo,
  ogImage,
  restaurantJsonLd,
  websiteJsonLd,
} from '../config/seo'

/** JSON for an inline <script>, with `<` escaped so the data can't close the tag. */
const toJson = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/**
 * Per-page <title>, meta description, canonical, Open Graph/Twitter tags and structured data.
 * React 19 hoists <title>, <meta> and <link> into <head>, both when pre-rendering and in the browser.
 */
export default function Seo() {
  const { pathname } = useLocation()
  const seo = getPageSeo(pathname)
  const url = canonicalUrl(pathname)

  const jsonLd: unknown[] = [restaurantJsonLd()]
  if (pathname === '/') jsonLd.push(websiteJsonLd())
  else if (seo.label) jsonLd.push(breadcrumbJsonLd(pathname, seo.label))

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="robots" content={seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {!seo.noindex && <link rel="canonical" href={url} />}

      <meta property="og:type" content="restaurant" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content="en_NG" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage.url} />
      <meta property="og:image:width" content={String(ogImage.width)} />
      <meta property="og:image:height" content={String(ogImage.height)} />
      <meta property="og:image:alt" content={ogImage.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={ogImage.url} />
      <meta name="twitter:image:alt" content={ogImage.alt} />

      {!seo.noindex && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJson(jsonLd) }} />
      )}
    </>
  )
}
