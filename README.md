# Barriers

A website that shows practical examples of WCAG 2.2 failures (levels A and AA),
so that you can experience and understand what accessibility barriers are like.

There is a home page and one page per WCAG principle: Perceivable, Operable, Understandable and
Robust. Each page lists failures by success criterion. Every example can be switched between a
**failing** and a **fixed** version, and links to the W3C Understanding page for its criterion.

## The main rule

Every failure is intentional, and everything else should meet WCAG 2.2 A and AA. A failure stays
inside its own example box and does not stop you from using the rest of the page. The fixed
version demonstrates one possible remediation. However, there might be other acceptable fixes, too.

Strictly, a page that contains a failure does not conform to WCAG. The site says this openly.

## Getting started

You need [Node.js](https://nodejs.org/) 22.12 or newer, and npm.

```sh
cd frontend
npm install
npm run dev
```

Vite prints the local address (by default http://localhost:5173).

The Express backend in `backend/` is not used by the frontend yet. To run it:

```sh
cd backend
npm install
npm run dev
```

It listens on port 3001, and the frontend dev server proxies `/api` to it.

## Scripts

In `frontend/`:

| Command           | What it does                      |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts the dev server             |
| `npm run build`   | Makes a production build          |
| `npm run preview` | Runs the production build locally |
| `npm run lint`    | Runs oxlint                       |

In `backend/`: `npm run dev` (restarts on changes) or `npm start`.


## License

[MIT](LICENSE). Third-party assets, and the success criterion texts quoted from W3C WCAG 2.2,
are listed in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md). The licenses of the npm
packages bundled into the site are written to `frontend/dist/licenses.txt` by `npm run build`.
