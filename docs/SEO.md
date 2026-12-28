# SEO guide for kavelis.llc

What was wrong, what the code now does, and what someone with account access still has to do. No one can guarantee a ranking or an indexing date, so none is promised here.

## 1. Why the old site was hard to index

Found by checking the live site in December 2026, before this version was deployed. Search Console was not available, so Google's own view of the site still needs checking (section 4).

| Finding | Effect | Now |
|---|---|---|
| Every page was sent as an empty `<div>` and filled in by JavaScript | Google had to render each page before seeing any text; many other crawlers saw nothing | Every page is prerendered as full HTML |
| Inner addresses redirected to a trailing slash, but canonicals and the sitemap named the address without one | Contradictory signals about which address to index | One address per page, without a slash |
| Unknown addresses returned the homepage with status 200 | "Soft 404" pages | A real 404 page and status |
| Arabic existed only as a browser setting | Arabic text could not be indexed | Arabic pages at `/ar/...`, linked by `hreflang` |
| No WordPress, SEO, or advertising pages | Nothing to match those searches | 25 service pages |
| Job listings used invalid structured data | Errors in rich-result reports | Removed |

`robots.txt` was not blocking Google Search. Cloudflare adds its own rules to the live file that block many AI crawlers. If you want to appear in AI assistants, review that setting in Cloudflare.

## 2. One main topic per page

Give each search topic one page. Before adding a page, check this table; if the topic is already here, improve that page instead.

| Topic | Page |
|---|---|
| software development company, technology partner | `/` |
| custom software development | `/services/custom-software-development` |
| custom ERP development, ERP for SMEs | `/services/erp-development` |
| full stack development | `/services/full-stack-development` |
| SaaS development, MVP | `/services/saas-product-development` |
| web application development | `/services/custom-web-applications` |
| business process automation | `/services/business-automation` |
| AI solutions for business | `/services/ai-enabled-solutions` |
| Power BI dashboards | `/services/business-intelligence-analytics` |
| API integration | `/services/api-system-integrations` |
| software maintenance | `/services/maintenance-support` |
| WordPress development | `/services/wordpress-development` |
| WordPress redesign | `/services/wordpress-website-redesign` |
| Elementor design | `/services/elementor-website-design` |
| WordPress plugin and theme development | `/services/wordpress-plugin-development` |
| WooCommerce development | `/services/woocommerce-development` |
| e-commerce and Shopify development | `/services/ecommerce-development` |
| WordPress speed | `/services/wordpress-speed-optimization` |
| WordPress maintenance and security | `/services/wordpress-maintenance-security` |
| digital marketing | `/services/digital-marketing` |
| SEO services | `/services/seo-services` |
| Google Ads management | `/services/google-ads-management` |
| Meta Ads management | `/services/meta-ads-management` |
| social media marketing | `/services/social-media-marketing` |
| content marketing | `/services/content-marketing` |
| conversion rate optimization | `/services/conversion-rate-optimization` |

These topics came from reading search results and competitor pages. No search-volume tool was available. Use Search Console queries, once they appear, to adjust them.

There are no city or country copies of these pages. Add a country page only when it has something real to say, such as a local project, local rules, or a local contact.

## 3. What the build checks

`npm run build` stops if a page has a missing or duplicate title or description, a wrong canonical, more or fewer than one `h1`, a broken internal link, an image without alt text, invalid structured data, or a sitemap mismatch. Run it alone with `npm run seo:check` after a build.

The sitemap is generated. Do not add one to `public/`.

## 4. After the first deployment

1. **Check the server.** `https://kavelis.llc/services` should return 200 with no redirect, and `https://kavelis.llc/not-a-page` should return 404:
   ```bash
   curl -sI https://kavelis.llc/services | head -3
   curl -sI https://kavelis.llc/not-a-page | head -1
   ```
   If `/services` redirects to `/services/`, turn off Pretty URLs in Netlify's post-processing settings.
2. **Google Search Console.** Add a *Domain* property for `kavelis.llc` and verify it with a DNS record in Cloudflare. Alternatively, use the HTML tag method and put its value in `VITE_GOOGLE_SITE_VERIFICATION`.
3. **Check for problems.** In Search Console, look at *Manual actions*, *Security issues*, *Removals*, and *Pages*.
4. **Submit** `https://kavelis.llc/sitemap.xml` under *Sitemaps*.
5. **Inspect** the homepage, `/services`, and the five most important services, and request indexing for each.
6. **Google Analytics 4.** Create a web stream, set `VITE_GA_MEASUREMENT_ID` in Netlify, and redeploy. Analytics loads only after a visitor accepts. Then link GA4 to Search Console.
7. **Bing Webmaster Tools.** Import the site from Search Console.

## 5. Google Business Profile

Create one only if Kavelis meets customers in person, at its premises or theirs, during stated hours. Online-only businesses are not eligible. Do not use a virtual office, a mailbox, or an address where no staff work. If eligible, use the same name, phone number, and website as this site.

## 6. Off-page work

Do these with real information, a few at a time:

- Complete the company's LinkedIn page and link it to the site. Ask team members to list Kavelis as their employer.
- Create profiles on directories buyers use, such as Clutch, GoodFirms, and the Shopify or WordPress communities.
- Ask clients whose sites Kavelis built whether they will add a credit link or give a review they write themselves.
- Offer a useful article or a project write-up to trade publications in the industries served.

Do not buy links, join link exchanges, post automated comments, or write reviews on a client's behalf.

## 7. Monthly routine

| When | Look at | Act if |
|---|---|---|
| Weekly for the first two months | *Pages* report | An important page is "Crawled – currently not indexed": improve its content and link to it from related pages |
| Monthly | *Performance*, by page and query | A page has many impressions but few clicks: rewrite its title and description. Two pages share a query: merge or separate them |
| Monthly | *Core Web Vitals* | LCP is above 2.5 s, INP above 200 ms, or CLS above 0.1 |
| Monthly | Enquiries and consultation requests in GA4 | A page gets visits but no enquiries: review its offer and call to action |

## 8. Suggested next 90 days

1. **Days 1–30:** deploy, finish section 4, and fix whatever Search Console reports. Complete the LinkedIn page.
2. **Days 31–60:** publish case studies for WordPress and marketing work, which have service pages but no examples yet. Add HydroSeal ERP screenshots if the client agrees.
3. **Days 61–90:** improve the service pages that get impressions but few clicks, using the queries shown in Search Console. Add more case studies.
