# Website Page Inventory — The XL Academy

Reference: `https://thexlacademy.com/`

## Discovery method

- Crawled the homepage and every reachable page via:
  - Primary navigation (Our Courses, Branches, Placement, Enroll Now, More).
  - All dropdown menus.
  - Footer link groups (Branches, Courses, Blog, legal links).
  - Every internal link found inside page bodies (course cards, CTA buttons, breadcrumbs, "explore" CTAs).
  - `sitemap.xml` → **not present** (404). `robots.txt` → **not present** (returns the site's custom 404 page).
  - `admin-api.php?action=list` → blog posts are dynamic; 3 posts published.
- Every discovered URL returned HTTP 200 and was audited (desktop + mobile).

## Shared layout

All pages share a single global stylesheet (`style.css`), a global script that injects the
Header + Footer + Modal + Floating CTAs (`components.js`), and **one page-specific `<style>` block**
whose selectors are scoped per-page in this recreation (`.pg-<name>`) to avoid collisions.

## Inventory

| No. | Page Name | Original URL | Page Type | Implementation Status |
|---|---|---|---|---|
| 1 | Homepage | `https://thexlacademy.com/` | Homepage | Done |
| 2 | Data Science with ML & Generative AI | `https://thexlacademy.com/data-science` | Course Detail | Done |
| 3 | Data Analytics with Python & Generative AI | `https://thexlacademy.com/data-analytics-python` | Course Detail | Done |
| 4 | Data Analytics | `https://thexlacademy.com/data-analytics` | Course Detail | Done |
| 5 | MIS & Reporting | `https://thexlacademy.com/mis-reporting` | Course Detail | Done |
| 6 | Power BI | `https://thexlacademy.com/power-bi` | Course Detail | Done |
| 7 | Tableau | `https://thexlacademy.com/tableau` | Course Detail | Done |
| 8 | SQL & SQL Server | `https://thexlacademy.com/sql-server` | Course Detail | Done |
| 9 | Python & Pandas | `https://thexlacademy.com/python` | Course Detail | Done |
| 10 | Machine Learning | `https://thexlacademy.com/machine-learning` | Course Detail | Done |
| 11 | Advanced Excel | `https://thexlacademy.com/advanced-excel` | Course Detail | Done |
| 12 | New Delhi Centre (HQ) | `https://thexlacademy.com/branch-delhi` | Branch / Location | Done |
| 13 | Gurugram Centre | `https://thexlacademy.com/branch-gurugram` | Branch / Location | Done |
| 14 | Noida Centre | `https://thexlacademy.com/branch-noida` | Branch / Location | Done |
| 15 | Bangalore Centre | `https://thexlacademy.com/branch-bangalore` | Branch / Location | Done |
| 16 | Pune Centre | `https://thexlacademy.com/branch-pune` | Branch / Location | Done |
| 17 | Mumbai Centre | `https://thexlacademy.com/branch-mumbai` | Branch / Location | Done |
| 18 | Placement & Career Support | `https://thexlacademy.com/placement` | Content / Landing | Done |
| 19 | Enroll Now | `https://thexlacademy.com/enroll` | Form | Done |
| 20 | Pay Now | `https://thexlacademy.com/pay-now` | Payment | Done |
| 21 | Education Loan & EMI | `https://thexlacademy.com/education-loan` | Form | Done |
| 22 | Blog | `https://thexlacademy.com/blog` | Listing | Done |
| 23 | Blog Post (dynamic) | `https://thexlacademy.com/blog-post?slug=…` | Detail | Done |
| 24 | Privacy Policy | `https://thexlacademy.com/privacy-policy` | Legal | Done |
| 25 | Terms & Conditions | `https://thexlacademy.com/terms-conditions` | Legal | Done |
| 26 | Cancellation & Refund Policy | `https://thexlacademy.com/cancellation-refund` | Legal | Done |
| 27 | Thank You | `https://thexlacademy.com/thank-you` | Confirmation | Done |

**Totals:** 27 routes discovered (1 homepage + 26 internal). 27 recreated. 0 pending.

## Notes / deviations

- **Blog** and **Blog Post** are server-rendered via `admin-api.php` on the reference. Because this
  recreation is a static React SPA, the 3 published posts were captured and are served from a local
  data module (`src/data/blog.ts`). New posts added to the reference backend after capture will not
  appear automatically.
- Legal pages (`privacy-policy.html`, `terms-conditions.html`, `cancellation-refund.html`) 301-redirect
  to extension-less URLs on the reference; the recreated routes use the extension-less form.
- `PAGE_CONFIG.preselect` values are retained verbatim in the page modules.
- No `about`, `contact`, or `careers` page exists on the reference, so none was created.
- Google Maps embeds on the six branch pages are retained as-is.
- The floating WhatsApp/Call CTAs, mobile bottom bar, and the enquiry modal are shared components
  (injected globally by the reference's `components.js`).
