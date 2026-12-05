# My website, CV and portfolio statically generated pages using Jekyll and hosted with Github pages
- Jekyll theme - WhatATheme, modified
- Inspired by [Markdown-CV](https://github.com/elipapa/markdown-cv) - as a base for CV-to-pdf feature

---
## Where the content lives

Resume data, icons, project screenshots and the CV PDF all come from a single
source repository: https://github.com/s-rb/s-rb

| Content | Source path in `s-rb/s-rb` | Local path here |
| --- | --- | --- |
| Resume data | `_data/cv_data.yml` | `_data/cv_data.yml` |
| Projects | `_data/projects.yml` | `_data/projects.yml` |
| Tech stack | `_data/tech-stack.yml` | `_data/tech-stack.yml` |
| Icons | `assets/images/icons/*.svg` | `assets/images/icons/*.svg` |
| Project screenshots | `assets/images/projects/*.png` | `assets/images/projects/*.png` |
| CV PDF | `cv/Roman_Surkov_CV.pdf` | `assets/files/cv.pdf` |

Do not edit these files here: the GitHub Actions workflow overwrites them on
every build. Change them in `s-rb/s-rb` and push.

## How to edit

1. Update the YAML in `s-rb/s-rb/_data`.
2. Push to `s-rb/s-rb`.
3. The `Deploy Jekyll site to Pages` workflow in this repository downloads the
   data and assets, rebuilds the site and deploys it.

The download only uses `raw.githubusercontent.com`, so it does not depend on
the GitHub API rate limit and needs no token.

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
