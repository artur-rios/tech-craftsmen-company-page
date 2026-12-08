# Tech Craftsmen Company page

The page of [Tech Craftsmen Company](https://www.techcraftsmen.net): a [Next.js](https://nextjs.org) site, run as a
Node server (`output: 'standalone'`) so its contact form can send messages through Hermes.

```bash
git clone https://git.techcraftsmen.net/artur-rios/tech-craftsmen-company-page.git
```

## Develop

```bash
npm ci
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm test           # vitest: the contact form's route
npm run build      # the server, in .next/standalone
```

## Run the image

The `Dockerfile` builds the site and runs Next's standalone server (`node server.js`) on port 8080, as a non-root user.
`/healthz` answers `ok`.

```bash
docker build --tag tech-craftsmen-company-page .
docker run --rm -p 8080:8080 --env-file contact.env tech-craftsmen-company-page
```

The build arguments `GIT_COMMIT` and `YGG_ENVIRONMENT` only label the image (public values, never a secret).

## Contact form

The form on `/contact` posts to `/api/contact`, which checks the fields, a honeypot and a
[Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) token, then hands the message to
[Hermes](https://git.techcraftsmen.net/artur-rios/hermes-api), the same way personal-page does. The message goes to
the company's address, with the visitor only as its reply-to. Its settings are read when the container runs (in
production, from yggdrasil's env file for the application), never at build time:

| Variable               | Purpose                                                                |
| ---------------------- | ---------------------------------------------------------------------- |
| `HERMES_BASE_URL`      | Hermes at its internal alias, e.g. `http://hermes-api.production:8080` |
| `HERMES_API_KEY`       | The company page's Hermes key                                          |
| `CONTACT_OWNER_EMAIL`  | Where messages go, and the address shown when sending fails            |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key                                        |
| `TURNSTILE_SITE_KEY`   | Cloudflare Turnstile site key                                          |

Without `TURNSTILE_SITE_KEY` the page shows `CONTACT_OWNER_EMAIL` instead of the form; when sending fails, it shows
the address too. Hermes needs a client for the site whose recipient policy is `fixed` and lists only
`CONTACT_OWNER_EMAIL`.

## Editing content

- **Services**: `src/lib/data/services.ts` (the home page's cards and the services page).
- **SaaS products**: `src/lib/data/saas.ts`. Each starts as a "Coming soon" placeholder: give it a `name`, a
  `description` and, once it is live, an `href`, and set `comingSoon` to `false`.
- **People**: `src/lib/data/people.ts`, with the photos in `public/people/` (already sized: they are not optimized
  at run time).

## Release

The site is served by [yggdrasil](https://git.techcraftsmen.net/artur-rios/yggdrasil) at `www.techcraftsmen.net`
(`techcraftsmen.net` redirects to it). A `release/*` branch deploys the homologation environment; the release pull
request into `main` deploys production, and Jenkins merges it and tags `v*`. Feature branches are cut from and merged
into `develop`.

## Contributing

The GitHub repository is a read-only mirror for the real, open-source code of tech-craftsmen-company-page. Its home is Forgejo, at
https://git.techcraftsmen.net/artur-rios/tech-craftsmen-company-page. If you want to contribute, e-mail me at arturdev@duck.com.
