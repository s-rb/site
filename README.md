# My website, CV and portfolio statically generated pages using Jekyll and hosted with Github pages
- Jekyll theme - WhatATheme, modified
- Inspired by [Markdown-CV](https://github.com/elipapa/markdown-cv) - as a base for CV-to-pdf feature

---
## Where the content lives

This repository only renders pages. The content comes from a single source:
https://github.com/s-rb/s-rb

| Content | Source in `s-rb/s-rb` | Local path |
| --- | --- | --- |
| Resume data | `_data/cv_data.yml` | `_data/cv_data.yml` |
| Projects | `_data/projects.yml` | `_data/projects.yml` |
| Tech stack | `_data/tech-stack.yml` | `_data/tech-stack.yml` |
| Icons | `assets/images/icons/*.svg` | `assets/images/icons/*.svg` |
| Project screenshots | `assets/images/projects/*.png` | `assets/images/projects/*.png` |
| CV PDF | `cv/Roman_Surkov_CV.pdf` | `assets/files/cv.pdf` |

**Do not edit these files here.** The workflow overwrites them on every build.

## How the content arrives

`.github/workflows/jekyll.yml` runs on every push to `master` and on a manual
dispatch. It:

1. downloads the three YAML files and the CV PDF with `curl` from
   `raw.githubusercontent.com` (no GitHub API, no token, no rate limit);
2. derives the icon and screenshot list from the YAML itself, so a new entry in
   `cv_data.yml` / `projects.yml` / `tech-stack.yml` is published automatically;
3. commits the changes back with `[skip ci]` when the data actually changed;
4. builds the site and deploys it to GitHub Pages.

Missing assets are reported as warnings and never break the deploy: the
previously committed file stays in place.

## Where the CV PDF comes from

The PDF is not printed by hand anymore. The `Generate CV PDF` workflow in
`s-rb/s-rb` builds this repository with the fresh data and renders the `/cv`
page to A4 with Playwright, then commits `cv/Roman_Surkov_CV.pdf` there. This
repository only downloads the result, so `assets/files/cv.pdf` and the PDF on
`s-rb/s-rb` are always the same file.

The print layout is `media/cv-print.css`. Its `@page` rule fixes the A4 page
box for both the browser print dialog and the automated build. Keep the
vertical margin at 8mm: larger values push the CV to a third page, because the
Linux CI runner substitutes a wider font for Verdana. The font stack therefore
starts with Arial/Liberation Sans, which have matching metrics on Linux and
macOS.

## How to edit

1. Change the YAML in `s-rb/s-rb/_data`.
2. Push to `s-rb/s-rb`.
3. That repository regenerates the PDF; this workflow picks up data, assets and
   PDF on the next build.

## Deploy to GitHub Pages:
1. **Set up Action Permissions:**
   - Go to your repository's `Settings`, click `Actions` => `General`.
   - In the `Actions permissions` section, select `Allow all actions and reusable workflows`.
   - Enable the checkbox for `Allow actions created by GitHub` and for `Allow actions by Marketplace verified creators`, then click `Save`.

2. **Configure GitHub Pages:**
   - Go to the `Pages` section and select `GitHub Actions` from the `Source` menu under `Build and Deployment`.

3. **Configure Jekyll Workflow:**
   - Choose the `Jekyll workflow` and click `Configure`.
   - Set `ruby-version` to `3.2` and click `Commit changes`.

4. **Trigger Build and Deployment:**
   - Commit any change to your repository to trigger a new build and deployment action.

5. **Check your website:**
   - Go to https://{YOUR_NAME}.github.io/{YOUR_REPO}/ for example https://s-rb.github.io/personal-website-whatatheme/
   - That's it! You are ready to use it!

### TODO:
- To add project pages on click (like blog posts)

### Credits :bulb:
* [Sneha Omer](http://sassyecoder.github.io/)
* [Harsh Trivedi](http://harsh98trivedi.github.io/)
* [thedevslot](https://github.com/thedevslot/WhatATheme)


### License
The contents of this repository are licensed under the [**GNU General Public License v2.0**](LICENSE)
