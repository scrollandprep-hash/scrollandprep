# ScrollandPrep

Website for @scrollandprep: "Your doomscroll just got smart."

Built with [Astro](https://astro.build) and a [Decap CMS](https://decapcms.org) dashboard. Hosted on Netlify.

## Daily use (no code)

1. Go to `yoursite.com/admin` and log in.
2. Pick **Daily Scroll**, **Prelims Pointers**, **Mains Angle** or **Visual Notes** and click **New**.
3. Fill in the title, summary and article (for Visual Notes, upload the image as the cover). Click **Publish**.
4. The site updates in a minute or two.

Homepage text, the reels shown in the phone, the Instagram link and the newsletter form live under **Site settings**. Privacy, Terms and Grievance pages are under **Pages**.

## One-time Netlify setup

1. Netlify → **Add new site → Import an existing project → GitHub** → pick this repo. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
2. Site configuration → **Identity** → Enable Identity. Under Registration, choose **Invite only**.
3. Identity → Services → **Enable Git Gateway**.
4. Identity → **Invite users**: add each team member's email. They accept the invite and set a password.
5. Domain management → add your custom domain and follow the DNS steps.
6. Update `site_url` and `display_url` in `public/admin/config.yml` to your domain.

## Newsletter

The subscribe boxes show a "coming soon" message until you paste a form URL in **Site settings → Newsletter form URL**.
The site also publishes an RSS feed at `/rss.xml`; most newsletter tools can email new posts from it automatically.

## Developers

```sh
npm install
npm run dev          # http://localhost:4321
npx decap-server     # in a second terminal, to use /admin locally without logging in
npm run build
```

- Posts: `src/content/posts/*.md` (one file per post; `section` decides where it appears)
- Pages: `src/content/pages/*.md`
- Site text: `src/data/site.json`
- Uploads: `public/uploads/`
- Design: `src/styles/global.css`, `src/components/`, `src/layouts/Base.astro`
