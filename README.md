# Yao Ge | Academic website

[Visit the website](https://yao-ge-1218am.github.io/yaoge.github.io/)

## Local preview

Open `index.html` in a web browser. Keep the `assets` folder, `styles.css`, and `script.js` alongside it. The site works without a build step.

## Publishing updates on GitHub Pages

1. Check **Settings → Pages** for the publishing branch and folder. Open that location in the repository, where the current `index.html` lives.
2. Select **Add file → Upload files**. Drag in `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder from the unzipped site. Keep the existing `.nojekyll` at the publishing root.
3. Review the file paths, commit the changes to the publishing branch, and check the Pages deployment in **Actions**. If the repository requires a pull request, merge it into the publishing branch.
4. Visit the homepage and check **About**, the publication filters, and both CV links.

## Maintaining the site

- Edit the profile, research, and publication list in `index.html`. The filter categories are published articles and proceedings, accepted papers, and preprints.
- The `data-cite` attribute on each publication matches an entry in `script.js`. Update the citation there when the publication record changes.
- Replace the public CV at `assets/Yao_Ge_CV.pdf`. Update the version query on its two links in `index.html` when replacing the file.
