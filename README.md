# S. Aravind — Portfolio

Personal portfolio for **S. Aravind**, a second-year B.Tech Artificial Intelligence & Data Science student (Class of 2029).

Live site: **https://aravind7sar.github.io/**

The design is a warm, monospace, single-column portfolio with dark/light themes, a live IST clock, and an animated moon/sun orb.

## Tech

- [Astro](https://astro.build/) (static output)
- TypeScript for content data
- Hand-written CSS with custom properties
- Self-hosted JetBrains Mono via Fontsource
- Inline SVG icons, no icon CDN or UI framework
- GitHub Pages serving the committed static build from `docs/`

## Local development

Requires Node.js 22.22+ and npm.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the static site to docs/
npm run preview  # preview the production build
```

## Updating content

| What | Where |
| --- | --- |
| Name, email, socials, status, education | `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Colours, type, spacing, layout | `src/styles/global.css` |
| Page structure | `src/pages/index.astro` |

### Adding skills

The Skills section is hidden while `skills` is empty. Add groups to `src/data/skills.ts` and the section will appear automatically:

```ts
export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: [{ name: 'Python' }, { name: 'C++' }],
  },
  {
    label: 'Data & ML',
    items: [{ name: 'pandas' }, { name: 'scikit-learn' }],
  },
];
```

Each skill can also take an optional local icon in `public/icons/`:

```ts
{ name: 'Python', icon: '/icons/python.svg' }
```

### Replacing the sample projects

The four projects currently shown (`NotePilot`, `LeafLens`, `TransitCast`, `ReviewRadar`) are **sample placeholders** marked with `sample: true` and a `Sample · …` badge. They have no live or GitHub links.

When real projects are ready, edit `src/data/projects.ts`:

```ts
{
  title: 'Your Project',
  badge: 'Featured',
  icon: 'sparkles',
  description: 'What it does and why it matters, in one or two sentences.',
  stack: ['Python', 'FastAPI'],
  sample: false,
  links: [
    { label: 'Live', href: 'https://example.com' },
    { label: 'GitHub', href: 'https://github.com/aravind7sar/your-project' },
  ],
}
```

Remove the sample entries once real work is in place.

## Deploying to GitHub Pages

This project lives in the user site repository **`aravind7sar.github.io`** and is published from the `main` branch's `/docs` folder.

When you change content or design:

1. Run `npm run build` to regenerate `docs/`.
2. Review the update locally with `npm run preview`.
3. Commit the source changes **and** the regenerated `docs/` folder.
4. Push to `main`. GitHub Pages republishes automatically within a minute or two.

Repository setting: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `/docs`**.

`public/.nojekyll` is included so GitHub Pages serves the `_astro/` assets correctly.

If you use a different repository name, update `site` in `astro.config.mjs`, the canonical URL in `src/data/site.ts` and `src/layouts/BaseLayout.astro`, and `public/sitemap.xml` / `public/robots.txt`.

## Design credit

Layout and mood inspired by [Subrata Choudhury's portfolio](https://p4r1ch4y.github.io/). Built from scratch with original code, copy, icons, and assets.
