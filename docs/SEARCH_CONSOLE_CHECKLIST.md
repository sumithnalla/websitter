# Search Console and Google Business Profile checklist

This is an owner run checklist for after a production release. No domain has been verified and no sitemap has been submitted by this repository work.

## Google Search Console

- [ ] Confirm `https://websitter.in/` is the chosen canonical host and the `www` host redirects to it in Cloudflare.
- [ ] Add a **Domain** property for `websitter.in` in Search Console.
- [ ] Copy the DNS TXT verification value from Search Console into the domain’s Cloudflare DNS records. Keep the value private and do not remove it after verification.
- [ ] Confirm ownership verification succeeds, then check that the apex and `www` versions resolve as intended.
- [ ] Submit `https://websitter.in/sitemap.xml` in the property’s Sitemaps section.
- [ ] Confirm Search Console reads the sitemap and reports the expected URL count. Resolve fetch errors before requesting indexing.
- [ ] Inspect representative P1 URLs with URL Inspection. Confirm the inspected canonical is the HTTPS apex URL and that the rendered page has its intended title and content.
- [ ] Request indexing for the homepage and a small set of important P1 pages. Requests do not guarantee indexing or a publication time.
- [ ] Review Page Indexing, Core Web Vitals, HTTPS and Manual Actions after data becomes available. Record any errors and the affected URLs.
- [ ] Recheck the sitemap after future releases that add or remove routes.

## Google Business Profile

- [ ] Confirm the business is eligible for a profile under Google’s current guidelines and that the owner controls the profile.
- [ ] Use the real business name and the most accurate primary category. Do not add keywords or unsupported service claims to the name.
- [ ] Confirm whether the business serves customers at a public address or is service-area only. Publish an address only if customers can visit it during stated hours.
- [ ] Set only the service areas the business can actually support; do not use an office address or a virtual location that does not qualify.
- [ ] Verify the phone, website URL, hours, services and contact method against current owner-approved business information.
- [ ] Add only approved photographs, logos and descriptions. Do not post fabricated reviews, client results or awards.
- [ ] Create a process for monitoring profile edits, customer questions and reviews. Respond without exposing personal or transaction details.
- [ ] Use the approved canonical website URL. If campaign attribution parameters are added, keep them consistent and test that the final URL still resolves correctly.
- [ ] Review the profile periodically and update it when the business, location or operating hours change.
