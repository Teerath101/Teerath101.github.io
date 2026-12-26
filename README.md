# Teerath Sondh — Portfolio

Personal portfolio site: business data analyst case studies, skills and projects.
Plain HTML, CSS and JavaScript. No build step needed.

## Branches

| Branch | Purpose |
|---|---|
| `main` | **Production.** GitHub Pages publishes this branch. Only merge here when a change is ready to go live. |
| `dev` | **Development.** Make and test all changes here first. |

## How to make a change

1. Switch to `dev`: `git checkout dev`
2. Edit the files, then preview locally: `python3 -m http.server 8000` and open http://localhost:8000
3. Commit and push: `git add . && git commit -m "Describe the change" && git push`
4. When it's ready to publish, open a pull request from `dev` into `main` on GitHub and merge it.
   GitHub Pages updates the live site within a minute or two.

## Files

| Path | What it is |
|---|---|
| `index.html` | Homepage |
| `rbc.html` | RBC case study |
| `tjene.html` | Tjene Consulting case study |
| `assets/js/main.js` | Particle background, sliders, "What I do" accordion, skills table |
| `assets/js/case-study.js` | Show/hide technical detail on case-study pages |
| `assets/js/vendor/particles.js` | [particles.js](https://github.com/VincentGarreau/particles.js) 2.0.0 (MIT licence) |
| `assets/img/` | Images and favicon |
| `Teerath-Sondh-Resume.pdf` | Résumé linked from the site (add this file) |

## To do

- Add `Teerath-Sondh-Resume.pdf` to the repository root, then switch the "Résumé · Coming soon" button and the LinkedIn nav link back to it.
- Wolseley and TD Securities case studies.
- Live Power BI dashboard (TD Securities project).
