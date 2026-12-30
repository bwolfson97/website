# brandonwolfson.com

My personal site. It's a small [Jekyll](https://jekyllrb.com) site with no theme.

## Change things

- **Home page:** `index.md`
- **About page:** `about.md`
- **Links in the footer:** `links` in `_config.yml`
- **Robots:** one file each in `_includes/robots/`

Gray text on a page is a placeholder. It comes from a `{: .you}` line in the page's file: replace the text above it and delete that line. The site won't publish while any is left.

## Add a post

Make a file in `_posts/` named like `2027-01-15-my-post.md`:

```markdown
---
title: My post
comments: true
---
Write here.
```

You can do all of this on github.com: open the file, click the pencil, and commit. The site updates by itself a few minutes later.

## How publishing works

1. A change lands on `master`.
2. GitHub builds the pages (`.github/workflows/site.yml`).
3. GitHub Pages serves them at brandonwolfson.com.

There are no keys or passwords to look after. It needs one repository setting: Settings > Pages > Source set to "GitHub Actions". If a change doesn't show up, the Actions tab says why.

## Preview on your computer (optional)

Needs the Ruby version in `.ruby-version`.

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
