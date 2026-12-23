# Compass Interior

A showcase website for an interior design studio in Sri Lanka, designed and built by Compass Digital.
Creative direction: **Form & Finish, spaces with purpose**.

Built with [Astro](https://astro.build) as a fully static site. No client framework, no trackers, no third-party requests.

## Run it

Needs Node 22.12 or newer.

```
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run check     # type check
npm run lint      # code style
npm test          # checks the build in Chrome (run the build first)
```

`npm test` uses the Chrome installed on the computer. Run one part with `node tests/run.mjs html`, `layout`, `axe` or `use`. Add a viewport width to `layout` or `axe` to check that size only.

## Edit the content

| What | Where |
|---|---|
| Name, email, phone, WhatsApp, address, social links | `src/data/site.ts` |
| Services, and the list of unconfirmed ones | `src/data/services.ts` |
| Projects | `src/data/projects.ts` |
| Floor plans | `src/data/plans.ts` |
| Principles and the five-stage process | `src/data/approach.ts` |
| Materials | `src/data/materials.ts` |
| Styles | `src/data/styles.ts` |
| Team and testimonials | `src/data/people.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Photo descriptions (alt text) | `src/data/photos.ts` |

Empty contact values show as "To be added". A new project in `projects.ts` gets its own page, card, filter entry and sitemap entry at the next build. Photographs go in `src/assets/photos/` and need a line in `photos.ts`.

After a deployment, `node tests/live.mjs` checks the published site.

To make a drawing from a photograph for the "Form, then finish" slider: `node tools/drawings.mjs <photo name>`.

## Before this becomes a real studio's website

The repository started empty, so nothing about the business could be verified. Nothing was invented to fill the gaps.

- [ ] Email, phone, WhatsApp, address and social links
- [ ] Team names, photographs, biographies and qualifications
- [ ] The five services on the site, and who they are for
- [ ] Whether 3D visualisation, custom furniture and joinery, or construction and fit-out are offered. The site says "ask us first" until then
- [ ] Real projects, with permission and photographs. All eight current projects are illustrative concepts and say so
- [ ] Testimonials. The section stays hidden while the list in `people.ts` is empty
- [ ] Budget bands in the enquiry form. They are neutral ranges, not prices
- [ ] A review of the Privacy Policy and the Terms and Conditions
- [ ] A final domain. Change it in `astro.config.mjs`, `src/data/site.ts`, `public/robots.txt` and `tests/run.mjs`

## The enquiry form is a demonstration

It checks the answers and builds a brief the visitor can copy. It sends and stores nothing, and says so before and after. To make it real, connect the submit handler in `src/pages/contact.astro` to a service, allow that address in the `Content-Security-Policy` in `vercel.json`, show success only after the service confirms it, and update the Privacy Policy.

## Deploy

Vercel builds the `main` branch. No environment variables are needed. Security headers are in `vercel.json`.

Design notes: [DESIGN.md](DESIGN.md). Image credits: [CREDITS.md](CREDITS.md).
