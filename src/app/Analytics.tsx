import { useEffect } from 'react';
import { trackConversion } from '../lib/analytics';

export default function Analytics() {
  const containerId = import.meta.env.VITE_GTM_ID;

  useEffect(() => {
    if (containerId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;
      script.dataset.websitterGtm = 'true';
      document.head.appendChild(script);
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link) return;

      const href = link.getAttribute('href')?.trim().toLowerCase() ?? '';
      if (href.startsWith('https://wa.me/') || href.startsWith('https://api.whatsapp.com/')) {
        trackConversion('whatsapp_click');
      } else if (href.startsWith('tel:')) {
        trackConversion('phone_click');
      } else if (href.startsWith('mailto:')) {
        trackConversion('email_click');
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [containerId]);

  return null;
}
