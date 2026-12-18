import { useEffect } from 'react';
import { assetUrl } from '../utils/assetUrl';

const SITE_URL = 'https://grexotix.com';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function Seo({
  title,
  description,
  path = '/',
  noIndex = false,
  image = assetUrl('/images/photos/hero-corporate.jpg'),
  schema = null,
}) {
  useEffect(() => {
    const fullTitle = title.includes('Grexotix') ? title : `${title} | Grexotix Edutech LLP`;
    document.title = fullTitle;

    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
    const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', fullImage);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonicalUrl);

    const existingScript = document.head.querySelector('script[data-gx-schema="true"]');
    if (existingScript) existingScript.remove();

    if (schema) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.gxSchema = 'true';
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.head.querySelector('script[data-gx-schema="true"]');
      if (s && schema) s.remove();
    };
  }, [title, description, path, noIndex, image, schema]);

  return null;
}
