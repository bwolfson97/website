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

## Preview it

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Publish

Pushing to `master` builds the site and puts it on the `gh-pages` branch, which GitHub Pages serves.
