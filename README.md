# Shortly

A responsive URL shortener built with React, TypeScript, Vite and Tailwind CSS for the [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G). The original references are in `design/`. The app serves the supplied artwork from `public/images/` and bundles Poppins locally.

## Run locally

Use Node.js 24 and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No API key or database is required. Clipboard access needs a secure context such as localhost or HTTPS.

| Command | Purpose |
| --- | --- |
| `npm test` | Run Vitest and React Testing Library once |
| `npm run test:watch` | Rerun tests during edits |
| `npm run build` | Type-check and create the production files in `dist/` |
| `npm run preview` | Serve the build locally with the same shortening proxy |

## Using Shortly

Paste a complete HTTP or HTTPS URL and select **Shorten It!**. The form validates the URL before sending it. Submitting a saved destination focuses the existing short link. The URL parser treats host case and default ports as equivalent and preserves path case, query strings and fragments.

- **Copy** writes the short URL to the clipboard and increments that row’s counter only on success.
- **QR code** loads the QR renderer on demand and generates the code in the browser.
- **Delete** removes a row from local history. It does not disable the original redirect.
- **Dark mode** follows the system preference until you choose a theme.
- **Free history** holds up to 100 links, subject to available browser storage. At the limit, existing records stay intact and new requests stop until you delete a row. Duplicates still point to the saved link.

## Other pages

Pricing previews a 1,000-link Pro plan without checkout. Login and Sign Up explain guest access. No accounts are created. The resources hub links to articles, an integration example and a support FAQ. About, Team, Careers and Contact describe a fictional team. The social icons open each platform’s homepage.

History stores the original URL, short URL, creation time and successful copy count in localStorage. Clearing site data removes local records. Shortly cannot report visits or clicks. Submitted URLs go to is.gd, so avoid shortening private credentials or sensitive links.

## Design and testing

The layout follows the 375px and 1440px reference designs. Darker secondary text and dark labels on cyan buttons improve contrast. Focus indicators, a skip link, live announcements and reduced-motion support are included.

The tests use controlled responses so they run offline after installation. They cover validation, duplicate detection, persistence, clipboard access, keyboard controls, loading, failure recovery and proxy behavior. To check the live integration, shorten a public URL, follow the result and verify the destination. Refresh, then try copying and deleting the saved link.
