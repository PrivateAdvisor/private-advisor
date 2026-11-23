# Private Advisor — GitHub / Hostinger static website

This is a portable HTML/CSS/JavaScript version reconstructed from the **original `private-advisor(1).html` file** in the user’s library and the **most recently provided `private-advisor-logo_Rev.svg`**. The ChatGPT Sites project itself was not accessible for source export, so changes made solely inside Sites after the initial import **cannot be verified as included**.

## Project structure

```text
index.html                     Single-page website
assets/css/style.css          Website styles
assets/js/main.js             Navigation, content interactions and enquiry email draft
assets/images/office.jpg      Self-hosted original site photograph
assets/images/meeting.jpg     Self-hosted original site photograph
assets/images/building.jpg    Self-hosted original site photograph
assets/images/private-advisor-logo.svg  Most recent supplied SVG logo (Rev)
assets/images/private-advisor-logo-alternative.svg  Earlier SVG logo
assets/fonts/README.md        Font information (uses system fonts; no font binaries needed)
scripts/build.py              Optional build to dist/
original-source/              Untouched original HTML snapshot
package.json                  Convenience scripts, no npm packages required
```

## Local preview

1. Unzip the archive. Open a terminal in this folder.
2. Run `python3 -m http.server 8000`.
3. Visit `http://localhost:8000`.

The page is a **static website**, so no Node, npm install or compilation is required. If desired, `python3 scripts/build.py` generates a `dist/` folder containing only the deployable files. `npm run build` invokes the same Python script if npm is available.

## Deploy from GitHub to Hostinger

1. Create a new GitHub repository, e.g. `private-advisor`. Keep it private if preferred.
2. Add the contents of this project at the repository root (do not upload only the ZIP). Commit and push. From this folder, command-line users can run:

   ```bash
   git init
   git add .
   git commit -m "Import Private Advisor website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/private-advisor.git
   git push -u origin main
   ```

3. In Hostinger hPanel, open the **website's hosting management** and find its Git integration / Git repository deployment option, **if available in your hosting plan**. Connect your GitHub repository using the URL and authentication method Hostinger requires. Set the deployment branch to `main` and the target folder to the site's document root (usually `public_html`). Follow Hostinger's current prompts to deploy.
4. If Git integration is unavailable, run `python3 scripts/build.py` locally and upload **the contents of `dist/`** (not the `dist` folder) to `public_html` using Hostinger File Manager or SFTP. You can continue versioning your files in GitHub and redeploy changes manually.
5. Confirm the homepage, images, navigation, mobile layout and form actions on the real domain. Enable SSL/HTTPS in Hostinger and confirm DNS points to the hosting plan.

**Important:** The website's `index.html` must be directly inside the document root. There is no build step on Hostinger for this static package. If your Hostinger Git setup uses a separate deployment folder, point it at the repository root, not `original-source/`.

## Before publishing

- In `assets/js/main.js`, replace `const BUSINESS_EMAIL = 'hello@example.com'` with your actual enquiry address. The enquiry form **does not send or store submissions**; it generates an email draft for the visitor to send. For real submissions, integrate an email or form service and add a privacy disclosure.
- In `index.html`, update visible `hello@example.com`, any sample text and business details. Review the services and claims for accuracy.
- Add legal business information, contact details, privacy policy and any necessary disclosures.
- The three included photographs are images embedded in the original source; they are illustrative stock photos identified there as Unsplash sources. Verify suitability and usage rights before publishing.
- The current deployed ChatGPT Sites version may differ. In particular, the logo used here is the later `private-advisor-logo_Rev.svg` supplied in the Library, **not a verified extraction from the live Sites project**. If Sites contains later visual edits, those must be reconciled from a direct export or screenshot/code access.

## Fonts and dependencies

Uses Arial, Helvetica, sans-serif as system fonts; no commercial font binaries or external libraries. All photos, CSS, JS, and the provided SVG logo live locally in `assets/`, so the site does not depend on a third-party CDN at runtime. No secrets or environment variables are required for the supplied static site.
