# Arihant Dalai · Portfolio 2.0V

Open `site/index.html` after extracting the complete ZIP. The portfolio has no build step,
package install, environment variables, trackers, or backend. Fonts, photos and the PDF documents
are bundled. The project repository links open GitHub and need an internet connection.

## Vercel cutover

1. Keep the current production deployment and its Git commit as your rollback point.
2. Import or open the GitHub project in Vercel and deploy the `portfolio-2.0v` branch as a Preview.
   The included `vercel.json` serves `site/` directly and keeps directory URLs consistent.
   If setting it up in the dashboard, use the **Other** framework preset with no build command.
3. On that Vercel Preview URL, check Home, About, Work, Writing, Contact, the résumé PDF,
   one older Work URL and one older Blog URL. Check a nonexistent path returns HTTP 404
   and confirm the scroll animations in a mobile browser, ideally Safari on an iPhone.
4. After signing off on the preview, merge the release branch or promote the inspected deployment
   to the existing custom domain. If the release misbehaves, restore the prior deployment.
   No DNS change is needed when replacing a deployment on the same Vercel project.

The canonical domain is `https://www.arihantdalai.in`. The build includes a sitemap, crawler hints,
a social sharing image, and a 404 page. The old About, Blog and Work routes remain available.
Change the canonical domain and sitemap if deploying this site permanently to a different domain.
