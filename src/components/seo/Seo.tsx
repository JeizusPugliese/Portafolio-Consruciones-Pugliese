import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { createSeoSchemas, getRouteSeo } from '../../lib/seo';

function upsertMeta(selector: string, create: () => HTMLMetaElement): HTMLMetaElement {
  const existing = document.head.querySelector<HTMLMetaElement>(selector);

  if (existing) {
    return existing;
  }

  const element = create();
  document.head.appendChild(element);
  return element;
}

function setMetaName(name: string, content: string): void {
  const element = upsertMeta(`meta[name="${name}"]`, () => {
    const meta = document.createElement('meta');
    meta.name = name;
    return meta;
  });

  element.content = content;
}

function setMetaProperty(property: string, content: string): void {
  const element = upsertMeta(`meta[property="${property}"]`, () => {
    const meta = document.createElement('meta');
    meta.setAttribute('property', property);
    return meta;
  });

  element.content = content;
}

function setCanonical(href: string): void {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const link = existing ?? document.createElement('link');

  link.rel = 'canonical';
  link.href = href;

  if (!existing) {
    document.head.appendChild(link);
  }
}

function setStructuredData(pathname: string): void {
  const id = 'structured-data';
  const existing = document.getElementById(id) as HTMLScriptElement | null;
  const script = existing ?? document.createElement('script');

  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(createSeoSchemas(pathname));

  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function Seo() {
  const location = useLocation();

  useEffect(() => {
    const pathname = `${location.pathname}${location.hash}`;
    const seo = getRouteSeo(pathname);

    document.documentElement.lang = 'es';
    document.title = seo.title;
    setMetaName('description', seo.description);
    setMetaName('robots', 'index, follow');
    setMetaProperty('og:title', seo.title);
    setMetaProperty('og:description', seo.description);
    setMetaProperty('og:type', seo.type);
    setMetaProperty('og:url', seo.canonical);
    setMetaProperty('og:image', seo.image);
    setMetaName('twitter:card', 'summary_large_image');
    setMetaName('twitter:title', seo.title);
    setMetaName('twitter:description', seo.description);
    setMetaName('twitter:image', seo.image);
    setCanonical(seo.canonical);
    setStructuredData(pathname);
  }, [location.hash, location.pathname]);

  return null;
}
