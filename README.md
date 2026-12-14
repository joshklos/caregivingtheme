# Caregiving Edition

A caregiving-focused newsletter theme for [Ghost](https://github.com/TryGhost/Ghost), adapted from Ghost's [Edition](https://github.com/TryGhost/Edition) theme.

# Instructions

1. Build the theme zip with `pnpm zip` (see below)
2. Log into Ghost, and go to the `Design` settings area to upload `dist/caregiving-edition.zip`

# Callout cards

Callouts use the handwritten "Nothing You Could Do" font, hide the emoji, and tilt each line slightly. On screens 768px and wider, a callout followed by a paragraph or list takes half the column and the text wraps around it; on smaller screens it is full width.

The colour you pick for a callout in the Ghost editor maps to the theme palette:

| Editor colour | Background | Text |
| --- | --- | --- |
| Grey (default) | Evergreen `#2F3D2C` | Petal `#F4ECDF` |
| Green | Willow `#7D8A5A` | Petal `#F4ECDF` |
| Blue | Petal `#F4ECDF` | Evergreen `#2F3D2C` |
| Red | Clay `#B5552F` | Petal `#F4ECDF` |
| Pink | Wild Rose `#A56D6E` | Petal `#F4ECDF` |
| Yellow | Golden Hour `#F7D7A6` | Evergreen `#2F3D2C` |
| Purple | Pampas `#D8C3A0` | Evergreen `#2F3D2C` |
| White | Petal `#F4ECDF` | Evergreen `#2F3D2C` |
| Accent | Site accent colour | Cream `#F7F2E8`, or Evergreen `#2F3D2C` on a light accent colour |

The Ghost editor itself still previews its own colours; the palette appears on the published site.

# Homepage

- **Quote over the cover image:** set **Homepage quote**, **Homepage quote attribution** and **Homepage quote location** (Top, Middle or Bottom: on a Fullscreen cover the quote's centre sits a third of the way down, halfway, or two thirds of the way down the image; on a Half screen cover, Top and Bottom inset the quote's top or bottom edge 10% from the image edge) in Ghost Admin under Design > Theme > Homepage. The theme adds the quotation marks and the dash before the attribution. With no quote set, the site description shows instead.
- **Introduction below the cover:** create and publish a Ghost **page** with the URL slug `homepage-intro`. Its content (written in the normal editor, with links, bold, multiple paragraphs and so on) appears between the cover and the latest posts. The page itself is marked so search engines don't list it. Delete or unpublish it to remove the introduction.
- **Latest posts:** two columns, Blog (posts tagged `blog`) and Newsletters (posts tagged `newsletter` or `newsletters`), five posts each, with a "View all" link to each tag page. On mobile, Blog comes first.

# Posts and tag pages

- **Newsletter posts** (tagged Newsletter or Newsletters) always use the plain header: title above, then the feature image at its own size (never cropped or enlarged), centred, with no gradient or text over it. The **Title over feature image** setting only affects other posts.
- **Member discussion** appears right after the post content, above the Share button. Posts tagged Newsletter or Newsletters don't show it.
- **"Published by"** at the end of posts can be turned off with the **Show published by** setting (Design > Theme > Post).
- **You might also like:** up to 3 posts sharing a topic tag with the post. Blog, Newsletter(s) and internal tags (like `#pinned`) don't count, so a post needs a topic tag (e.g. Self-care) to show the section. Turn it off with **Show related posts** (Design > Theme > Post).
- **Floating images:** insert the **Image left** or **Image right** snippet directly above an image card, and the paragraphs, lists and quotes after the image wrap around it (image at 40% of the column) on screens 768px and wider; on phones it stays full width. Wide and full-width images aren't floated. To create the snippets once: add an HTML card containing `<div class="float-image-marker" data-float="left">⬅ Image left</div>` (or `data-float="right">Image right ➡`), then save it as a snippet. The label only shows in the editor.
- **Listing date format** (Design > Theme): how dates appear in post lists (tag pages, homepage columns, related posts). "Theme default" keeps the original style: day and month in compact lists, the full date where excerpts are shown.
- **Blog and Newsletters logos:** the image set on each tag in Ghost Admin (Tags > edit tag > Tag image) replaces the title on /tag/blog/ and /tag/newsletters/, at 120px tall (70px on mobile). Until an image is set, the logos bundled with the theme in assets/images/ are used. Other tags show their image as a small circle above the name.
- **Margin images:** each of /tag/blog/ and /tag/newsletters/ can have decorative images (transparent PNG or SVG) in its side margins. Set them under Design > Theme: **Blog margin left image**, **Blog margin right image** and **Blog margin image positions** (top, middle or low for each side), and the same three for Newsletters. They show on screens 1100px and wider, up to 300px wide.
- **Pinned posts:** add the internal tag `#pinned` to a post and it's shown in a "Pinned" box at the top of each of its tag pages (for example /tag/blog/), and left out of the list below it. Remove the tag to unpin.

# Development

Caregiving Edition styles are compiled using Gulp/PostCSS to polyfill future CSS spec. You'll need [Node](https://nodejs.org/), [pnpm](https://pnpm.io/) and [Gulp](https://gulpjs.com) installed globally. After that, from the theme's root directory:

```bash
# Install
pnpm install

# Run build & watch for changes
pnpm dev
```

Now you can edit `/assets/css/` files, which will be compiled to `/assets/built/` automatically.

The `zip` Gulp task packages the theme files into `dist/caregiving-edition.zip`, which you can then upload to your site.

```bash
pnpm zip
```

## Theme translations

Please see the @Tryghost/Themes/theme-translations/README.md for how to edit or contribute translations.

# Copyright & License

Copyright (c) 2013-2026 Ghost Foundation - Released under the [MIT license](LICENSE).
