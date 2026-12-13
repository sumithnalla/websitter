import { PageData } from '../types/page';
import googleAds from './pages/digital-marketing/google-ads-agency';
import digitalMarketingHub from './pages/digital-marketing/digital-marketing-hub';
import googleAdsPackages from './pages/packages/google-ads-packages';
import realEstateMarketing from './pages/industries/real-estate-marketing';
import hitechCity from './pages/locations/hitech-city';
import privacyPolicy from './pages/legal/privacy-policy';
import budgetGuide from './blog/google-ads-budget-planning-guide';
import { corePages } from './pages/core/core-pages';
import serviceHubs from './pages/core/service-hubs';
import digitalMarketingP1, { seoP1 } from './pages/digital-marketing/p1-services';
import { websiteP1 } from './pages/websites/p1-services';
import { creativeBusinessP1 } from './pages/services/p1-services';
import { packageP1 } from './pages/packages/p1-packages';
import itSapTraining from './pages/industries/it-sap-training';
import { digitalMarketingP2 } from './pages/digital-marketing/p2-services';
import { websiteP2 } from './pages/websites/p2-services';
import { creativeP2 } from './pages/services/p2-creative';
import { businessP2 } from './pages/business/p2-services';
import { packageP2 } from './pages/packages/p2-packages';
import { industryP2, industriesHub } from './pages/industries/p2-industries';
import { locationsP2, areasHub } from './pages/locations/p2-locations';
import { informationP2 } from './pages/core/p2-information';
import { careersPage, industriesP3 } from './pages/industries/p3-industries';
import { creativeP3, digitalP3, websiteBusinessP3 } from './pages/services/p3-services';
import { locationsP3 } from './pages/locations/p3-locations';
import { starterPosts } from './blog/starter-posts';

export const samplePages: PageData[] = [googleAds, digitalMarketingHub, googleAdsPackages, realEstateMarketing, hitechCity, privacyPolicy, budgetGuide];
export const additionalPages: PageData[] = [...corePages, ...serviceHubs, ...digitalMarketingP1, ...seoP1, ...websiteP1, ...creativeBusinessP1, ...packageP1, itSapTraining, ...digitalMarketingP2, ...websiteP2, ...creativeP2, ...businessP2, ...packageP2, ...industryP2, industriesHub, ...locationsP2, areasHub, ...informationP2, ...digitalP3, ...websiteBusinessP3, ...creativeP3, ...industriesP3, careersPage, ...locationsP3, ...starterPosts];
export const allPages: PageData[] = [...samplePages, ...additionalPages];
const pagesByPath = new Map(allPages.map((page) => [page.path, page]));

export function getPageData(path: string) {
  return pagesByPath.get(path);
}
