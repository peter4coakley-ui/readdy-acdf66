import { blogPosts } from '@/mocks/blog';

const rawSiteUrl = import.meta.env.VITE_SITE_URL || 'https://rmslandscapeconstruction.com';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'RMS Landscaping & Construction';
export const DEFAULT_OG_IMAGE =
  'https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp';

export interface RouteSeo {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  ogTitle?: string;
  ogDescription?: string;
  noindex?: boolean;
}

export const NOT_FOUND_SEO: RouteSeo = {
  title: 'Page Not Found | RMS Landscaping & Construction',
  description:
    'The page you were looking for could not be found. Browse RMS Landscaping & Construction services across Lynn, MA and the North Shore.',
  noindex: true,
};

const staticRoutes: Record<string, RouteSeo> = {
  '/': {
    title: 'Landscaping & Hardscaping in Lynn, MA | RMS Landscape Construction',
    description:
      'Landscaping, paver patios, retaining walls & hardscaping in Lynn, MA and the North Shore. Free estimates, fully insured, 10+ years experience.',
    keywords:
      'landscaping Lynn MA, hardscaping Massachusetts, paver installation North Shore, retaining walls Lynn, landscape design MA, outdoor construction, grading and excavation, garden beds, RMS landscaping',
    ogTitle: 'RMS Landscaping & Construction — Premium Outdoor Services | Lynn, MA',
    ogDescription:
      'RMS Landscaping & Construction delivers premium hardscaping, paver installation, retaining walls, landscape design, grading, and outdoor construction across Lynn, MA and the North Shore. Residential & commercial. Free estimates. Fully insured. 10+ years experience.',
    imageAlt:
      'RMS Landscaping & Construction — premium hardscaping and landscaping in Lynn, MA',
    type: 'website',
  },
  '/paver-patios': {
    title: 'Paver Patio Installation Lynn MA | RMS Landscaping and Construction',
    description:
      'Paver patio installation in Lynn, MA and the North Shore by RMS Landscaping & Construction. Custom concrete, brick, and natural stone patios built to last.',
    keywords:
      'paver patio installation Lynn MA, paver patios North Shore MA, paver patio contractor Massachusetts, Unilock pavers Lynn, Techo-Bloc patio installation',
    image:
      'https://readdy.ai/api/search-image?query=Custom%20paver%20patio%20installation%20in%20a%20New%20England%20backyard%2C%20interlocking%20concrete%20pavers%20laid%20in%20a%20herringbone%20pattern%2C%20warm%20gray%20and%20tan%20tones%2C%20neatly%20edged%20garden%20beds%20and%20lush%20green%20lawn%2C%20a%20residential%20Massachusetts%20home%20in%20the%20background%2C%20warm%20golden%20hour%20sunlight%2C%20professional%20landscape%20photography%2C%20crisp%20detail%2C%20inviting%20premium%20outdoor%20living%20space&width=1600&height=900&seq=service-paver-patios-hero-01&orientation=landscape',
    imageAlt: 'Paver patio installation in Lynn, MA and the North Shore',
    type: 'website',
  },
  '/retaining-walls': {
    title: 'Retaining Wall Installation Lynn MA | RMS Landscaping and Construction',
    description:
      'Retaining wall installation in Lynn, MA and the North Shore by RMS Landscaping & Construction. Natural stone and concrete block walls built to hold grade through New England winters.',
    keywords:
      'retaining wall installation Lynn MA, retaining wall contractor North Shore MA, retaining wall cost Lynn MA, replace timber retaining wall Massachusetts, concrete block retaining wall',
    image:
      'https://readdy.ai/api/search-image?query=Natural%20stone%20retaining%20wall%20terraced%20into%20a%20sloped%20New%20England%20backyard%2C%20dry-stacked%20granite%20blocks%20with%20plantings%20cascading%20over%20the%20wall%20top%2C%20stone%20steps%20leading%20up%20the%20grade%2C%20green%20lawn%20above%20and%20mulched%20bed%20below%2C%20warm%20late%20afternoon%20light%2C%20professional%20landscape%20photography%2C%20crisp%20detail%2C%20rich%20earthy%20tones&width=1600&height=900&seq=service-retaining-walls-hero-01&orientation=landscape',
    imageAlt: 'Retaining wall installation with natural stone in Lynn, MA',
    type: 'website',
  },
  '/landscape-design': {
    title: 'Landscape Design & Installation in Lynn, MA | RMS',
    description:
      'RMS Landscaping & Construction designs and installs landscapes across Lynn, MA and the North Shore — plant selection, garden beds, grading, and full-yard transformations. Free estimates.',
    keywords:
      'landscape design Lynn MA, landscaping company Lynn MA, landscape installation North Shore, garden bed installation Massachusetts, plant selection Lynn, grading and excavation North Shore',
    image:
      'https://readdy.ai/api/search-image?query=Freshly%20planted%20spring%20garden%20bed%20with%20colorful%20perennial%20flowers%20and%20green%20shrubs%2C%20dark%20mulch%20base%2C%20neat%20stone%20edging%2C%20bright%20natural%20daylight%2C%20clean%20simple%20background%2C%20professional%20landscaping%20photography&width=1600&height=900&seq=garden-installation&orientation=landscape',
    imageAlt: 'Landscape design and garden bed installation in Lynn, MA',
    type: 'website',
  },
  '/faq': {
    title: 'Landscaping FAQ | Lynn, MA & North Shore | RMS Construction',
    description:
      'Answers to common questions about RMS Landscaping & Construction services, pricing, timelines, materials, and service areas across Lynn, MA and the North Shore.',
    keywords:
      'landscaping FAQ Lynn MA, hardscaping questions Massachusetts, RMS Landscaping frequently asked questions',
    imageAlt: 'Frequently asked questions about RMS Landscaping & Construction',
    type: 'website',
  },
  '/blog': {
    title: 'Landscaping & Hardscaping Blog | RMS Landscaping, Lynn MA',
    description:
      'Paver patios, retaining walls, drainage and outdoor living guides for homeowners in Lynn, MA and the North Shore, from RMS Landscaping & Construction.',
    keywords:
      'landscaping blog Lynn MA, hardscaping guides Massachusetts, paver patio cost, retaining wall cost North Shore',
    imageAlt: 'RMS Landscaping & Construction blog for Lynn, MA homeowners',
    type: 'website',
  },
};

const blogRoutes: Record<string, RouteSeo> = {};

blogPosts.forEach((post) => {
  const seoTitle = 'seoTitle' in post && post.seoTitle ? post.seoTitle : post.title;
  blogRoutes[`/blog/${post.slug}`] = {
    title: seoTitle,
    description: post.excerpt,
    keywords: `${post.category} Massachusetts, ${post.category} Lynn MA, RMS Landscaping & Construction`,
    image: post.thumbnail,
    imageAlt: `${post.title} — RMS Landscaping & Construction`,
    type: 'article',
  };
});

export const routeSeo: Record<string, RouteSeo> = {
  ...staticRoutes,
  ...blogRoutes,
};

export function getRouteSeo(pathname: string): RouteSeo {
  const normalized =
    pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  return routeSeo[normalized] ?? NOT_FOUND_SEO;
}

export function canonicalFor(pathname: string): string {
  const normalized =
    pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  return `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
}