# Sarvesh Sehra · AEGIS LABS

Personal portfolio at [aegis-labz.github.io](https://aegis-labz.github.io).

Four public project case studies: Semester Desk Offline, TerraPlan, BeastScraper and SourcePilot. The site includes real project imagery, an architecture explorer, project search, repository activity and a printable project sheet.

## Development

Serve the repository with Python's static HTTP server. The checked-in HTML and assets need no package installation or build tool to preview.

Run python tools/check_site.py for local file/link/content checks. Run python tools/package_site.py to create the exact GitHub Pages artifact. The publishing workflow runs both commands before deployment.

Content is authored in tools/generate.py; run it when changing the shared page templates or project data. CSS and browser behavior live in style.css and app.js.

## Verification

The site is reviewed at 390×844 and 1440×1000, with extra 360px overflow checks. Browser QA exercises search, empty results, filters, architecture keyboard navigation, image inspection, mobile navigation, public GitHub activity success/failure, clipboard feedback and no-JavaScript content.

## Attribution

See [ASSETS.md](ASSETS.md) and the case-study credits. Fonts retain their OFL notices. Project applications retain their own licences. Portfolio screenshots show demo or recorded prototype content, not private records.

## Publishing

GitHub Pages uses the repository's workflow source. Publishing the portfolio does not alter any project application's storage or backend configuration.
