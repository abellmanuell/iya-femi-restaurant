// Search engine + social preview data for every page.
import { site } from './site'

export const siteUrl = 'https://iyafemirestaurant.com'
export const ogImage = {
  url: `${siteUrl}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: `${site.name} storefront in Niger State, Nigeria`,
}

export type PageSeo = {
  title: string
  description: string
  /** Breadcrumb label for inner pages. */
  label?: string
  noindex?: boolean
}

/** Pages that are pre-rendered and listed in the sitemap. */
export const pageSeo: Record<string, PageSeo> = {
  '/': {
    title: 'Iya Femi Restaurant | Home-Style Nigerian Food in Niger State',
    description:
      'Iya Femi Restaurant serves authentic, home-style Nigerian meals cooked fresh every day in Niger State. Dine in with us or order delivery via Foodrive.',
  },
  '/about': {
    title: 'About Iya Femi Restaurant | Our Story & Nigerian Recipes',
    description:
      'Meet the family behind Iya Femi Restaurant: fresh market ingredients, time-honoured Nigerian recipes and warm hospitality in every plate we serve.',
    label: 'About',
  },
  '/contact': {
    title: 'Contact Iya Femi Restaurant | Location, Hours & Phone',
    description:
      'Find Iya Femi Restaurant in Niger State, Nigeria. See our opening hours, call or email us, or order your favourite Nigerian dishes on Foodrive.',
    label: 'Contact',
  },
  '/feedback': {
    title: 'Share Your Feedback | Iya Femi Restaurant',
    description:
      'Ate with us or ordered on Foodrive? Tell Iya Femi Restaurant what you loved and what we can do better. Every review helps us serve you better.',
    label: 'Feedback',
  },
}

export const notFoundSeo: PageSeo = {
  title: 'Page Not Found | Iya Femi Restaurant',
  description: 'This page does not exist. Head back to Iya Femi Restaurant for home-style Nigerian meals.',
  noindex: true,
}

export function getPageSeo(path: string): PageSeo {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  return pageSeo[clean] ?? notFoundSeo
}

export function canonicalUrl(path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path.replace(/\/+$/, '')}`
}

export function restaurantJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${siteUrl}/#restaurant`,
    name: site.name,
    alternateName: site.shortName,
    description: pageSeo['/'].description,
    slogan: site.tagline,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/iya-femi-logo.webp`,
    image: [ogImage.url],
    servesCuisine: ['Nigerian', 'African'],
    priceRange: '₦₦',
    acceptsReservations: false,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Niger',
      addressCountry: 'NG',
    },
    areaServed: { '@type': 'State', name: 'Niger State, Nigeria' },
    ...(site.phoneIsPlaceholder ? {} : { telephone: site.phone }),
    email: site.email,
    openingHoursSpecification: site.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    hasMenu: site.foodrive.web,
    sameAs: [site.socials.instagram, site.socials.tiktok],
    potentialAction: {
      '@type': 'OrderAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: site.foodrive.web,
        actionPlatform: [
          'https://schema.org/DesktopWebPlatform',
          'https://schema.org/MobileWebPlatform',
          'https://schema.org/IOSPlatform',
          'https://schema.org/AndroidPlatform',
        ],
      },
      deliveryMethod: 'https://purl.org/goodrelations/v1#DeliveryModeOwnFleet',
    },
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: site.name,
    url: `${siteUrl}/`,
    inLanguage: 'en-NG',
    publisher: { '@id': `${siteUrl}/#restaurant` },
  }
}

export function breadcrumbJsonLd(path: string, label: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: label, item: canonicalUrl(path) },
    ],
  }
}
