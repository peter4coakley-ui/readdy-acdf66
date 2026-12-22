import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  canonicalFor,
  getRouteSeo,
} from '@/seo/routeSeo';

type MetaTarget = 'name' | 'property';

function upsertMeta(target: MetaTarget, key: string, content?: string) {
  const matches = document.head.querySelectorAll<HTMLMetaElement>(
    `meta[${target}="${key}"]`
  );
  if (!content) {
    matches.forEach((tag) => tag.remove());
    return;
  }

  const [first, ...rest] = Array.from(matches);
  rest.forEach((tag) => tag.remove());

  const tag = first ?? document.createElement('meta');
  if (!first) {
    tag.setAttribute(target, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  const matches = document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  const [first, ...rest] = Array.from(matches);
  rest.forEach((tag) => tag.remove());

  const link = first ?? document.createElement('link');
  if (!first) {
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Single, centralized route-aware SEO manager.
 * Applies the same managed set of tags on every route change so metadata
 * from a previous route can never leak into the next one.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getRouteSeo(pathname);
    const url = canonicalFor(pathname);
    const ogTitle = seo.ogTitle ?? seo.title;
    const ogDescription = seo.ogDescription ?? seo.description;
    const image = seo.image ?? DEFAULT_OG_IMAGE;
    const imageAlt = seo.imageAlt ?? `${SITE_NAME} — Lynn, MA`;

    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'keywords', seo.keywords);
    upsertMeta('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow');

    upsertCanonical(url);

    upsertMeta('property', 'og:type', seo.type ?? 'website');
    upsertMeta('property', 'og:title', ogTitle);
    upsertMeta('property', 'og:description', ogDescription);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', ogTitle);
    upsertMeta('name', 'twitter:description', ogDescription);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', imageAlt);
  }, [pathname]);

  return null;
}