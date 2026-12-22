import { testimonials } from '@/mocks/testimonials';

export default function SeoSchema() {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://rmslandscapeconstruction.com';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LandscapeContractor',
    '@id': `${siteUrl}/#business`,
    name: 'RMS Landscaping & Construction',
    alternateName: 'RMS Landscaping',
    description:
      'Premium hardscaping, landscaping, and outdoor construction services in Lynn, MA and the North Shore. Residential and commercial. Free estimates. Fully insured. 10+ years experience.',
    url: siteUrl,
    logo: 'https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp',
    image: 'https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp',
    telephone: '+13347696576',
    email: 'Rmslconstruction@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Union Street',
      addressLocality: 'Lynn',
      addressRegion: 'MA',
      postalCode: '01902',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.4668,
      longitude: -70.9495,
    },
    areaServed: [
      {
        '@type': 'City',
        name: 'Lynn',
      },
      {
        '@type': 'City',
        name: 'Saugus',
      },
      {
        '@type': 'City',
        name: 'Revere',
      },
      {
        '@type': 'City',
        name: 'Swampscott',
      },
      {
        '@type': 'City',
        name: 'Nahant',
      },
      {
        '@type': 'City',
        name: 'Lynnfield',
      },
      {
        '@type': 'City',
        name: 'Peabody',
      },
      {
        '@type': 'City',
        name: 'Salem',
      },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '07:00',
        closes: '19:00',
      },
    ],
    priceRange: '$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Check, Credit Card',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Landscaping & Hardscaping Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Paver Installation',
            description:
              'Custom patio, walkway, and driveway paver installation using premium materials.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Retaining Walls',
            description:
              'Engineered retaining walls built with natural stone and concrete block systems.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Landscape Design',
            description:
              'Complete landscape design and installation from plant selection to full-yard transformations.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Grading & Excavation',
            description:
              'Professional site preparation, grading, and excavation services.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Garden Beds & Mulching',
            description:
              'Seasonal garden bed installation, edging, and fresh mulch application.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Outdoor Construction',
            description:
              'Steps, outdoor kitchens, fire pit areas, and structural outdoor features.',
          },
        },
      ],
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      reviewCount: testimonials.length,
    },
    review: testimonials.map((t) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: t.name,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
      reviewBody: t.quote,
    })),
    sameAs: ['https://www.facebook.com/', 'https://www.instagram.com/'],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}