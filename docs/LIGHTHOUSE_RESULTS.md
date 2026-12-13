# Phase 8 mobile Lighthouse results

Audited with Lighthouse 13.8.0 and Chrome mobile emulation against the local production preview. The above-the-fold mockup was re-audited after changing it from lazy to eager, high-priority loading.

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | 95 | 98 | 100 | 100 | 1.640 s | 0.000 |
| `/services/` | 98 | 98 | 100 | 100 | 1.603 s | 0.044 |
| `/about-us/` | 98 | 98 | 100 | 100 | 1.542 s | 0.000 |
| `/google-ads-agency-in-hyderabad/` | 99 | 98 | 100 | 100 | 1.621 s | 0.000 |
| `/digital-marketing-for-real-estate-in-hyderabad/` | 97 | 98 | 100 | 100 | 1.650 s | 0.000 |
| `/digital-marketing-agency-in-hitech-city/` | 96 | 98 | 100 | 100 | 1.696 s | 0.000 |
| `/blog/` | 99 | 100 | 100 | 100 | 1.586 s | 0.000 |
| `/blog/google-ads-budget-planning-guide/` | 98 | 98 | 100 | 100 | 1.597 s | 0.000 |
| `/privacy-policy/` | 99 | 98 | 100 | 100 | 1.617 s | 0.000 |
| `/faqs/` | 97 | 98 | 100 | 100 | 1.807 s | 0.000 |

All ten routes meet the plan's mobile targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100, LCP below 2.5 s and CLS below 0.1. The LCP image on content pages had been marked `loading="lazy"`; giving that above-the-fold image eager, high-priority loading brought the slowest flagged page below 1.81 s.

These Lighthouse results are from local Chrome mobile emulation. Firefox and WebKit responsive/keyboard checks pass separately; real Safari and physical-device review remain part of preview review.
