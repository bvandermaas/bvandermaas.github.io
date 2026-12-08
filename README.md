# bvandermaas Technical Blog

A clean, dark-themed Jekyll blog with responsive design and excellent readability. Built from scratch with no prebuilt themes.

## Features

- **Dark-first design** inspired by Monokai Charcoal (purple variant)
- **Responsive layout** with persistent sidebar on desktop and mobile navigation
- **Syntax highlighting** for code blocks with copy-to-clipboard functionality
- **Category and tag support** for organizing content
- **Reading time estimation** for articles
- **SEO optimized** with Open Graph and Twitter Card metadata
- **Accessibility first** with keyboard navigation and semantic HTML
- **Fast static generation** with Jekyll 4.4.1

## Quick Start

### Installation

1. Ensure you have Ruby 4.0+ installed
2. Clone this repository
3. Install dependencies:

```bash
bundle install
```

### Local Development

Start the local development server with live reload:

```bash
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000` in your browser.

### Building for Production

```bash
bundle exec jekyll build
```

The generated site will be in the `_site/` directory.

## Writing Posts

### Create a New Post

Create a new Markdown file in `_posts/` with the naming convention:

```
_posts/YYYY-MM-DD-your-post-slug.md
```

### Post Front Matter

Every post should include this front matter:

```yaml
---
layout: post
title: "Your Post Title"
date: 2024-12-08 15:00:00 +0100
categories: ["Category1", "Category2"]
tags: ["tag1", "tag2"]
description: "Brief description for social sharing and SEO"
---

# Your post content in Markdown...
```

### Example Post

See `_posts/2024-12-08-getting-started-with-jekyll.md` for a complete example showing formatting, code blocks, and other features.

## Customization

### Site Configuration

Edit `_config.yml` to customize:

- Site title and description
- Author name
- Base URL and site URL
- Jekyll plugins

### Colors and Styling

The design uses CSS custom properties defined in `_sass/_tokens.scss`:

```scss
--bg: #000C18;           // Main background
--surface: #111827;      // Cards and panels
--text: #F8F8F2;         // Primary text
--accent: #AE81FF;       // Links and highlights
--pink: #F92672;         // Syntax keywords
--green: #A6E22E;        // Syntax functions
--yellow: #E6DB74;       // Syntax strings
--cyan: #66D9EF;         // Syntax types
--orange: #FD971F;       // Syntax comments
```

Modify these values to customize the entire color scheme.

### Typography

Font choices and sizes are configured in `_sass/_tokens.scss`. The theme uses system UI fonts for optimal performance:

- **Sans-serif:** System UI font stack (Segoe UI, Roboto, Helvetica)
- **Monospace:** SF Mono, Monaco, or Courier New for code

### Sidebar Navigation

Edit `_includes/sidebar.html` to add or remove navigation links.

### About Page

Personalize `/about/` with your biography, skills, and contact information.

## Site Structure

```
.
├── _config.yml              # Site configuration
├── Gemfile                  # Ruby dependencies
├── _layouts/                # Page templates
│   ├── default.html        # Base layout
│   ├── home.html           # Homepage
│   ├── post.html           # Blog post template
│   └── page.html           # Static pages
├── _includes/              # Reusable components
│   ├── head.html           # <head> section
│   ├── sidebar.html        # Navigation sidebar
│   ├── footer.html         # Site footer
│   └── post-card.html      # Post preview card
├── _sass/                  # SCSS stylesheets
│   ├── _tokens.scss        # Design tokens and CSS variables
│   ├── _layout.scss        # Layout and component styles
│   ├── _typography.scss    # Text and heading styles
│   └── _code.scss          # Code block styling
├── assets/
│   ├── css/main.scss       # Main stylesheet
│   └── js/site.js          # Interactive features
├── _posts/                 # Blog articles
├── articles.md             # Articles index
├── categories.md           # Category index
├── about.md                # About page
└── index.md                # Homepage
```

## Deployment

### GitHub Pages

This site is configured to deploy automatically to GitHub Pages using GitHub Actions.

**To enable deployment:**

1. Push this repository to GitHub (branch: `main`)
2. Go to **Settings → Pages**
3. Set **Source** to "GitHub Actions"
4. The workflow will run automatically on each push

The site will be deployed to: `https://bvandermaas.github.io`

### Manual Deployment

To deploy manually:

1. Build the site: `bundle exec jekyll build`
2. Upload the `_site/` directory to your hosting provider
3. Configure your domain to point to the hosting provider

## Development Workflow

1. **Create a branch** for new content or features
2. **Write posts** in Markdown
3. **Test locally** with `bundle exec jekyll serve --livereload`
4. **Commit changes** with descriptive messages
5. **Push to main** to trigger automatic deployment

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- **Static generation** ensures fast page loads
- **CSS is optimized** with no external frameworks
- **JavaScript is minimal** (~4KB), only for interactivity
- **No external CDN dependencies** for reliability

## Accessibility

- Semantic HTML5 elements
- WCAG 2.1 Level AA compliance
- Keyboard navigation support
- Focus indicators visible on all interactive elements
- Skip-to-content link for screen readers
- Proper heading hierarchy
- Color contrast meets accessibility standards

## Troubleshooting

### "Command not found: bundle"

Install bundler:
```bash
gem install bundler
```

### Port 4000 is already in use

Specify a different port:
```bash
bundle exec jekyll serve --port 4001 --livereload
```

### CSS not loading

Clear Jekyll cache:
```bash
bundle exec jekyll clean
bundle exec jekyll serve --livereload
```

### Sass deprecation warnings

The build uses `@use` instead of `@import` to avoid Sass deprecation warnings.

## Contributing

This is a personal blog. Feel free to fork and customize for your own use!

## License

This blog design and code are provided as-is. The content in `_posts/` is the property of bvandermaas.

## Support

For Jekyll documentation: https://jekyllrb.com/docs/

---

**Happy blogging!** 🚀
