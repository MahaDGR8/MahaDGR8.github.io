# Maha Emmanuel Maha — Professional Portfolio

A recruiter-focused portfolio covering workforce management, real-time operations, operational analysis and practical automation projects.

Built with HTML, CSS and JavaScript. Features include responsive glass surfaces, career and project filters, interactive case studies, dark/light appearance and reduced-motion support. Fonts are self-hosted with their licences.

## CV requests

The public website accepts CV enquiries by email. The full CV is not stored in this repository.

## Published portfolio

Live website: **[https://mahadgr8.github.io/](https://mahadgr8.github.io/)**

This repository is the source for the published HTML portfolio. The `main` branch is the publishing branch; the five HTML pages are sections of this one website.

GitHub Pages deployment is configured in `.github/workflows/pages.yml` and runs on pushes to `main` or a manual dispatch. The build publishes only the five HTML pages, stylesheet, script and assets. No API or package installation is required.

Branches named `dependabot/github_actions/...` hold proposed deployment-tool updates, not separate portfolio editions. Review and test those updates before merging; only `main` publishes automatically.

## Local preview

Run `python3 -m http.server 8765 --bind 127.0.0.1` in this directory and open http://127.0.0.1:8765 in Firefox.
