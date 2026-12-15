COMPANY MANAGEMENT SYSTEM — WEBSITE PACKAGE
=============================================

FILES
-----
index.html       Main website page
style.css        Website styles extracted from your original HTML
script.js        Website JavaScript extracted from your original HTML
assets/          Favicon and space for images
manifest.json    Basic installable-web-app metadata
robots.txt       Search engine crawling rules
sitemap.xml      Sitemap TEMPLATE (replace YOUR-DOMAIN.com)
404.html         Not-found page
.nojekyll        Helps deployments on GitHub Pages

PUBLISHING
----------
1. Upload the CONTENTS of this folder to the public web root of your hosting
   (often named public_html, www, or htdocs).
2. Make sure index.html is directly inside that public web root.
3. Open your hosting's domain in a browser and test all pages and buttons.
4. After connecting your real domain, replace YOUR-DOMAIN.com in sitemap.xml.
5. Update the Sitemap line in robots.txt with your real sitemap URL.
6. Add the sitemap to Google Search Console if you want Google to discover it.

IMPORTANT DATA LIMITATION
-------------------------
The original application stores its data in browser localStorage under the key
"pm". This means data is stored separately in each browser/device and is not
automatically shared between employees, branches, or users. Clearing browser
data can also remove that browser's saved records.

Public hosting alone does NOT provide:
- a shared central database;
- user accounts and secure login;
- roles and permissions;
- multi-branch live synchronization;
- server-side backups.

Those require a backend/API, database, authentication, and security rules.
Do not store sensitive customer or company records in this static-only version
as though it were a secure multi-user system.

The original application UI and core client-side code have been preserved.
No domain, hosting account, or backend credentials were provided, so this
package is prepared for upload but is not itself published on the internet.

ENHANCEMENTS IN THIS BUILD
--------------------------
- Product catalog with SKU, description, cost/selling price, stock and low-stock threshold.
- Stock receipt, basic stock movement log, branch records and stock transfer flow.
- Product lookup/search and low-stock indication.
- Existing invoice/employee/customer/expense/settings screens remain in place.

IMPORTANT LIMITATION
-------------------
This ZIP remains a static browser application using localStorage. It does NOT
implement secure server authentication, roles, central SQL database, real
multi-device synchronization, or server-side backup. Branch records and stock
are stored in the same browser data store. These production capabilities need
a backend service and database; they cannot be made secure by client-side JS.

HELP CENTER & LANGUAGES
----------------------
- Added a Help Center section at the end of the side navigation with descriptions of the dashboard, invoices, employees, clients, expenses, reports, settings, products/inventory, and branches.
- Preserved the existing six built-in interface language choices: Arabic, English, French, Persian, Chinese, and Hindi.
- Added an extended language list and Google Translate website widget in the Help Center. Google Translate can translate into 200+ languages depending on current service support; an internet connection is required and machine translation may not be perfect. The extended list is a language picker/catalog, not 200 manually authored native translations.
- The language service is external and may change or be blocked by browser/network settings.

