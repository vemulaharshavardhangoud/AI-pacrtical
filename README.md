# Recall Atlas

Independent study library for semester 5 AI (01AI0511). Includes 18 lessons, unit bookmarks, completion tracking, unit practice and a 12-question mixed mock with per-answer feedback. Questions are original practice material. The browser stores progress on the visitor’s device.

## Run locally
From the site directory run `python -m http.server 8000` and open http://localhost:8000. No dependencies or API keys are required.

## Publish
The static site is designed for the root of a dedicated gh-pages branch. In the repository’s Settings → Pages, choose Deploy from a branch, then gh-pages and /(root). GitHub will show the live URL when it finishes.

## Optional monetization
The educational library is free. For optional reader support, put your public HTTPS supporter link in supportUrl in config.js. For the companion exam workbook, add the owner-supplied PDF to an external digital-product checkout that handles payment and delivery, then set workbookUrl to that public product URL. Empty settings hide the respective links. Keep the paid PDF and all payment credentials out of the repository. If you turn the project into a primarily commercial storefront or SaaS, use suitable commercial hosting. See https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits.
