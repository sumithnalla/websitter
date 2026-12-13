export const site = {
  name: 'Websitter',
  url: 'https://websitter.in',
  description: 'Websitter is a creative design & development studio building premium, high-converting business websites, e-commerce stores, landing pages & digital marketing solutions. Based in India.',
  email: 'websitter.in@gmail.com',
  phoneDisplay: '+91 6301251516',
  phoneInternational: '+916301251516',
  whatsappUrl: 'https://wa.me/916301251516',
  defaultOgImage: 'https://websitter.in/images/generated/og/ss.webp',
  sameAs: [
    'https://www.instagram.com/websitter.in',
    'https://www.facebook.com/websitter.in/',
  ],
  areaServed: ['Hyderabad', 'India'],
} as const;

export const canonicalUrl = (path: string) => {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}/`;
  return `${site.url}${normalizedPath}`;
};
