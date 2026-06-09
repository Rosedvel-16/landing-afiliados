export function local(filename: string): string {
  return `/images/${filename}`;
}

export const images = {
  hero: {
    main: local('promo.avif'),
    secondary: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80&auto=format&fit=crop',
    accent: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80&auto=format&fit=crop',
  },
  benefits: {
    wide: local('intercet-certificado.png'),
    detail: local('intercet-equipo.jpg'),
  },
  steps: [
    local('registro.png'),
    local('catalog.png'),
    local('afiliacion.png'),
    local('step-comparte.jpg'),
  ],
  courses: [
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507679799987-c73779587cdf?w=700&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517694714362-df5ea4514830?w=700&q=80&auto=format&fit=crop',
  ],
  earnings: local('earnings-calculator.jpg'),
  intercet: local('intercet-certificado.png'),
  testimonials: [
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80&auto=format&fit=crop',
  ],
  gallery: [
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80&auto=format&fit=crop',
    local('gallery-premium.jpg'),
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80&auto=format&fit=crop',
  ],
  cta: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&auto=format&fit=crop',
  faq: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&q=80&auto=format&fit=crop',
  valueStrip: [
    local('value-dinero.jpg'),
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559526324-593bc073d938?w=400&q=80&auto=format&fit=crop',
    local('value-cursos.jpg'),
  ],
} as const;

export type ImageCut =
  | 'blob'
  | 'diagonal'
  | 'arch'
  | 'tilt-left'
  | 'tilt-right'
  | 'circle'
  | 'notch'
  | 'wave'
  | 'hex'
  | 'frame'
  | 'panorama';

function resolveImageSrc(src: string): string {
  if (src.startsWith('http') || src.startsWith('/')) return src;
  if (src.startsWith('./public/')) return src.slice('./public'.length);
  if (src.startsWith('public/')) return `/${src.slice('public'.length)}`;
  if (src.startsWith('./images/')) return src.slice(1);
  if (src.startsWith('images/')) return `/${src}`;
  return local(src);
}

export function img(
  src: string,
  alt: string,
  cut: ImageCut = 'frame',
  loading: 'lazy' | 'eager' = 'lazy',
): string {
  const resolved = resolveImageSrc(src);
  const isExternal = resolved.startsWith('http');
  const referrerPolicy = isExternal ? ' referrerpolicy="no-referrer"' : '';

  return `<img src="${resolved}" alt="${alt}" class="media media--${cut}" loading="${loading}" decoding="async"${referrerPolicy} onerror="this.classList.add('media--error')" />`;
}
