COMPANY MANAGEMENT SYSTEM — UPDATED WEBSITE
=============================================

PROJECT CONTENTS
----------------
index.html       Main application shell
style.css        Responsive UI styling and print styles
script.js        Application logic, local data storage and workflows
assets/          Existing favicon and project assets
manifest.json    Installable web app metadata
404.html         Not-found page
robots.txt       Search engine crawling rules
sitemap.xml      Sitemap template

WHAT WAS IMPLEMENTED
--------------------
- Kept the original static HTML/CSS/JavaScript project and localStorage data model.
- Refined the dark navy sidebar, white content cards, blue table headers, buttons,
  responsive layout and modal styling to follow the December 2026 PDF guide.
- Added an in-app Help Center with searchable topics and expandable instructions.
- Added contextual "؟ شرح" links on invoice, employee, customer and expense screens.
- Invoice form now includes delivery method and branch selection.
- Selecting a saved customer in the invoice form fills the customer's phone and address.
- Invoice printing includes company/customer details, items, tax, payment and delivery
  methods, installment schedule, and installment payment controls.
- Added per-installment payment registration and cancellation with automatic balance
  and invoice status recalculation.
- Corrected installment due-date formatting to use local calendar dates.
- Preserved employee, customer, expense, reports, settings, logo, backup and restore flows.
- Preserved the product catalog, stock movements, branches and stock transfer features.
- Connected inventory to invoice creation: catalog products are checked against the
  selected branch and available stock, stock is deducted on invoice save, stock is
  restored when an invoice is deleted, and invoice edits recalculate the deduction.
- Manual service/product descriptions that are not in the catalog remain allowed.

HOW TO RUN
----------
Option A — Open directly:
1. Extract the ZIP file.
2. Open index.html in a modern browser (Chrome, Edge or Firefox).

Option B — Run a local web server (recommended):
1. Extract the ZIP file.
2. Open a terminal in the extracted folder.
3. Run:
      python -m http.server 8000
4. Open:
      http://localhost:8000

DATA AND BACKUP
---------------
The application stores data in browser localStorage under the key "pm".
Data is local to that browser and device; it is not automatically synchronized
between computers or users. Use Settings > Export Data regularly and keep the
JSON backup somewhere safe. Importing a backup replaces the current local data.

PRODUCTION LIMITATIONS
----------------------
This is the original static client-side application, not a server-backed multi-user
system. It does not provide secure login, user roles, a central database, or live
cross-device synchronization. Those require a backend, database, authentication,
and server-side security. Do not treat localStorage as secure storage for sensitive
business records.

TESTING NOTES
-------------
- JavaScript syntax validation completed successfully with Node.js.
- Inventory branch validation, stock deduction, and installment paid-amount logic
  were exercised with isolated logic tests.
- Automated browser interaction testing could not be completed in this environment:
  the available Chromium runtime blocked local/network navigation. Please run the
  app using the instructions above and verify it in your target browser/device.
