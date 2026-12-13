import { PageData } from '../types/page';
import googleAds from './pages/digital-marketing/google-ads-agency';
import digitalMarketingHub from './pages/digital-marketing/digital-marketing-hub';
import googleAdsPackages from './pages/packages/google-ads-packages';
import realEstateMarketing from './pages/industries/real-estate-marketing';
import hitechCity from './pages/locations/hitech-city';
import privacyPolicy from './pages/legal/privacy-policy';
import budgetGuide from './blog/google-ads-budget-planning-guide';

export const samplePages: PageData[] = [googleAds, digitalMarketingHub, googleAdsPackages, realEstateMarketing, hitechCity, privacyPolicy, budgetGuide];
const pagesByPath = new Map(samplePages.map((page) => [page.path, page]));

export function getPageData(path: string) {
  return pagesByPath.get(path);
}
