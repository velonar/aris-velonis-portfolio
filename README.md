# Aris Velonis

[arisvelonis.com](https://arisvelonis.com/) · Selected work in documentary film, visual identity and editorial design.

The portfolio is a static site built with HTML, CSS and JavaScript. GitHub Pages publishes the `docs/` folder directly from `main`.

## Local preview

From the repository root, run `python3 scripts/preview.py` and open [localhost](http://127.0.0.1:8080/). Use Ctrl+C to stop the server. With Node.js 22 or later, run `node scripts/check.mjs` to validate the site files, links, media, JavaScript and domain settings. Both tools use only standard libraries.

## Editing the portfolio

- `docs/index.html` contains the home page, biography, contact details and PDF links.
- `docs/projects.js` lists the projects, credits, process notes and images.
- `docs/assets/` holds the artwork, film excerpt and English captions.
- `docs/style.css` and `docs/site.js` control layout, navigation and motion.

## Publishing

In [GitHub Pages settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), choose **Deploy from a branch**, select **main** and **/docs**, then save. Keep `docs/.nojekyll` empty and `docs/CNAME` set to the single hostname `arisvelonis.com`. Use the [custom domain settings](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) to check DNS and enable HTTPS.

Push updates to `main` to publish them. Only the files in `docs/` are served as the website. All tracked files and commit history are visible in a public repository.
