// Structured data (schema.org) that search engines read on every page.
import { EMAIL, NAME, SOCIAL, TITLE } from './site'

export const websiteSchema = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}#website`,
  url: siteUrl,
  name: NAME,
  alternateName: TITLE,
  publisher: {
    '@type': 'Person',
    name: NAME,
  },
  inLanguage: ['es-CL', 'en-US'],
  description:
    'Portfolio personal de Emmanuel Norambuena, Product Engineer chileno. AI infrastructure, Functional Web Components (emmy-dom), full-stack development, y real-time systems.',
  image: `${siteUrl}/og-image.png`,
  author: {
    '@type': 'Person',
    '@id': `${siteUrl}#person`,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${siteUrl}/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
})

export const personSchema = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${siteUrl}#person`,
  name: NAME,
  givenName: 'Emmanuel',
  familyName: 'Norambuena',
  url: siteUrl,
  jobTitle: 'Product Engineer',
  email: EMAIL,
  image: `${siteUrl}/eanorambuena.jpg`,
  nationality: {
    '@type': 'Country',
    name: 'Chile',
  },
  birthPlace: {
    '@type': 'Country',
    name: 'Chile',
  },
  homeLocation: {
    '@type': 'Place',
    name: 'Chile',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CL',
    },
  },
  knowsAbout: [
    'Software Engineering',
    'React',
    'TypeScript',
    'Artificial Intelligence',
    'AI Infrastructure',
    'AI Cost Optimization',
    'Product Development',
    'Web Development',
    'Full Stack Development',
    'Three.js',
    'Node.js',
    'AWS',
    'PostgreSQL',
    'React Native',
    'Functional Web Components',
    'emmy-dom',
    'emmy.js',
    'Tamagui',
    'Expo',
    'Astro',
    'Tailwind CSS',
    'Docker',
    'Nuxt 3',
    'Vue',
    'Next.js',
    'Supabase',
    'Auth0',
    'Real-time Systems',
    'GIS',
    'Geospatial Visualization',
    'Mining Software',
    'Open Source',
    'Community Building',
    'Developer Advocacy',
    'Vite',
    'Pulumi',
    'Cloud Infrastructure',
    'AWS Infrastructure',
    'Serverless',
    'SST (Serverless Stack)',
    'Financial Engineering',
    'RiskAmerica',
    'Bloomberg Terminal',
    'Financial Modeling',
    'Yahoo Finance API',
    'Kalman Filter',
    'TradingView',
    'Market Data Analysis',
    'Quantitative Finance',
  ],
  knowsLanguage: ['Spanish', 'English'],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Pontificia Universidad Católica de Chile',
    url: 'https://www.uc.cl',
  },
  worksFor: {
    '@type': 'CollegeOrUniversity',
    name: 'Pontificia Universidad Católica de Chile',
    url: 'https://www.uc.cl',
  },
  sameAs: Object.values(SOCIAL),
})

export const profilePageSchema = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${siteUrl}/`,
  name: TITLE,
  description: 'Portfolio de Emmanuel Norambuena, Product Engineer. AI infrastructure, full-stack development, real-time systems.',
  image: [`${siteUrl}/og-image.png`, `${siteUrl}/eanorambuena.jpg`],
  mainEntity: {
    '@id': `${siteUrl}#person`,
  },
  dateCreated: '2024-01-01T00:00:00-03:00',
  dateModified: new Date().toISOString(),
  datePublished: '2024-01-01T00:00:00-03:00',
})

export const breadcrumbSchema = (breadcrumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.name,
    item: crumb.url,
  })),
})

export const neuralWorksSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://neuralworks.cl/#organization',
  name: 'NeuralWorks SpA',
  url: 'https://neuralworks.cl',
  description: 'Startup chilena de tecnología que desarrolla soluciones POS para tablets con React Native, AWS y Tamagui.',
  foundingDate: '2021',
  founder: { '@type': 'Person', name: 'Vicente Sánchez' },
  address: { '@type': 'PostalAddress', addressCountry: 'CL' },
}

export const talksSchema = (talks) => ({
  '@context': 'https://schema.org',
  '@graph': talks.map(({ videoId, name, description }) => ({
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    uploadDate: '2024-01-01',
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
  })),
})

export const featuredProjectsSchema = (siteUrl, projects) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Featured Projects',
  description: 'Real products shipped for real users — from open source to fintech to mining.',
  numberOfItems: projects.length,
  itemListElement: projects.map((project, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: `${siteUrl}/projects/${project.slug}/`,
    name: project.title.en,
  })),
})

export const pressSchema = (articles) => ({
  '@context': 'https://schema.org',
  '@graph': articles.map((article) => ({
    '@type': 'Article',
    headline: article.title.es,
    description: article.summary.es,
    url: article.url,
    author: { '@type': 'Organization', name: article.source },
    publisher: { '@type': 'Organization', name: article.source },
    ...(article.date && { datePublished: article.date }),
  })),
})
