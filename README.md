# Arihant Dalai Portfolio

Personal portfolio website for Arihant Dalai, featuring projects, blog posts, and an about page built with Next.js, Once UI, and MDX.

## Getting Started

1. Clone the repository
```bash
git clone https://github.com/arihantdalai/arihant_portfolio.git
```

2. Install dependencies
```bash
npm install
```

3. Run the dev server
```bash
npm run dev
```

## Customize Content

Update these files to change site content and config:
- `src/resources/content.tsx` for profile, home, about, work, and blog data.
- `src/resources/once-ui.config.ts` for theming, fonts, and SEO defaults.
- `public/images/og/home.jpg` for the homepage share image.
- `public/images/` for avatars and project images.
- `public/documents/` for resume and certificates.

## Blog Posts And Projects

Add new MDX files here:
- `src/app/blog/posts`
- `src/app/work/projects`

## Deployment Notes

Set your public site URL in `.env`:
```bash
NEXT_PUBLIC_BASE_URL=https://www.arihantdalai.in
```

This value is used for Open Graph images, schema metadata, and the sitemap.

## Scripts

```bash
npm run dev
npm run build
npm run start
```

## License

See `LICENSE` for details.
