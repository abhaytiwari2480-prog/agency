export const SITE_URL = 'https://aura-thrills.vercel.app';

export const DEFAULT_TITLE =
  'Aura Thrills | Student Travel Marketplace & Affordable College Trips in India';

export const DEFAULT_DESCRIPTION =
  'Aura Thrills is a trusted student travel agency and student travel marketplace connecting college students with verified operators for affordable student trips, college trips in India, trekking packages, and budget travel packages.';

export const DEFAULT_IMAGE = `${SITE_URL}/hero-manali-new.jpg`;

const SECTION_SEO = {
  hero: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    canonical: `${SITE_URL}/`,
  },
  packages: {
    title: 'Budget Travel Packages & Affordable Student Trips | Aura Thrills',
    description:
      'Explore affordable student trips, college trips in India, and budget travel packages across Manali, Spiti, Ladakh, Goa, and Kerala on the Aura Thrills student travel marketplace.',
    canonical: `${SITE_URL}/`,
  },
  'treks-camping': {
    title: 'Trekking Packages & Himalayan Student Camps | Aura Thrills',
    description:
      'Discover guided Himalayan trekking packages and college camping adventures including Hampta Pass, Kedarkantha, Chopta Tungnath, and Triund via Aura Thrills.',
    canonical: `${SITE_URL}/`,
  },
  about: {
    title: 'Student Trip Memories & Himalayan Adventures | Aura Thrills',
    description:
      'Browse real student travel moments and Himalayan expeditions organized through Aura Thrills and trusted partner agencies across India.',
    canonical: `${SITE_URL}/`,
  },
  feedback: {
    title: 'Student Reviews & College Trip Stories | Aura Thrills',
    description:
      'Read honest experiences from Indian college students and travelers who explored India with affordable student trips and trekking packages from Aura Thrills.',
    canonical: `${SITE_URL}/`,
  },
};

function toAbsoluteUrl(assetPath) {
  if (!assetPath) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(assetPath)) return assetPath;
  const normalized = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${SITE_URL}${normalized}`;
}

function truncateDescription(text, maxLen = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return DEFAULT_DESCRIPTION;
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 3).trimEnd()}...`;
}

function upsertMeta(selector, attributes) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([k, v]) => {
      if (k !== 'content') el.setAttribute(k, v);
    });
    document.head.appendChild(el);
  }
  if (attributes.content !== undefined) {
    el.setAttribute('content', attributes.content);
  }
}

function upsertCanonical(href) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildSeoPayload({
  activeSection,
  selectedDestination,
  selectedPackage,
  selectedArticle,
}) {
  if (selectedPackage) {
    const priceText = selectedPackage.startingPriceINR
      ? `From ₹${Number(selectedPackage.startingPriceINR).toLocaleString('en-IN')}`
      : '';
    const title = `${selectedPackage.name}${
      selectedPackage.duration ? ` (${selectedPackage.duration})` : ''
    } | Aura Thrills`;
    const baseDesc =
      selectedPackage.shortDescription ||
      selectedPackage.tagline ||
      `Book ${selectedPackage.name} college & student trip package with Aura Thrills.`;
    const suffix = priceText ? ` ${priceText} per person on Aura Thrills.` : '';
    return {
      title,
      description: truncateDescription(`${baseDesc}${suffix}`),
      canonical: `${SITE_URL}/?package=${encodeURIComponent(selectedPackage.id)}`,
      image: toAbsoluteUrl(selectedPackage.image),
      queryPath: `/?package=${encodeURIComponent(selectedPackage.id)}`,
    };
  }

  if (selectedDestination) {
    const isTrek =
      Array.isArray(selectedDestination.highlights) &&
      /trek|pass|summit|glacier/i.test(
        `${selectedDestination.name} ${selectedDestination.headline || ''}`
      );
    const label = isTrek ? 'Trekking Packages' : 'Affordable Student Trips & Packages';
    const title = `${selectedDestination.name} ${label} | Aura Thrills`;
    const priceText = selectedDestination.startingPriceINR
      ? ` Starting ₹${Number(selectedDestination.startingPriceINR).toLocaleString('en-IN')}.`
      : '';
    const descSource =
      selectedDestination.tagline ||
      selectedDestination.description ||
      `Explore ${selectedDestination.name} college trips and budget travel packages with Aura Thrills.`;
    return {
      title,
      description: truncateDescription(`${descSource}${priceText}`),
      canonical: `${SITE_URL}/?destination=${encodeURIComponent(selectedDestination.id)}`,
      image: toAbsoluteUrl(selectedDestination.image),
      queryPath: `/?destination=${encodeURIComponent(selectedDestination.id)}`,
    };
  }

  if (selectedArticle) {
    return {
      title: `${selectedArticle.title} | Aura Thrills Journal`,
      description: truncateDescription(selectedArticle.subtitle || DEFAULT_DESCRIPTION),
      canonical: `${SITE_URL}/`,
      image: toAbsoluteUrl(selectedArticle.image),
      queryPath: null,
    };
  }

  const sectionMeta = SECTION_SEO[activeSection] || SECTION_SEO.hero;
  return {
    title: sectionMeta.title,
    description: sectionMeta.description,
    canonical: sectionMeta.canonical,
    image: DEFAULT_IMAGE,
    queryPath: '/',
  };
}

export function applySeoMetadata(state) {
  if (typeof document === 'undefined') return;
  const seo = buildSeoPayload(state);

  if (document.title !== seo.title) {
    document.title = seo.title;
  }

  upsertMeta('meta[name="description"]', {
    name: 'description',
    content: seo.description,
  });
  upsertCanonical(seo.canonical);

  upsertMeta('meta[property="og:title"]', {
    property: 'og:title',
    content: seo.title,
  });
  upsertMeta('meta[property="og:description"]', {
    property: 'og:description',
    content: seo.description,
  });
  upsertMeta('meta[property="og:url"]', {
    property: 'og:url',
    content: seo.canonical,
  });
  upsertMeta('meta[property="og:image"]', {
    property: 'og:image',
    content: seo.image,
  });

  upsertMeta('meta[name="twitter:title"]', {
    name: 'twitter:title',
    content: seo.title,
  });
  upsertMeta('meta[name="twitter:description"]', {
    name: 'twitter:description',
    content: seo.description,
  });
  upsertMeta('meta[name="twitter:image"]', {
    name: 'twitter:image',
    content: seo.image,
  });

  return seo;
}
