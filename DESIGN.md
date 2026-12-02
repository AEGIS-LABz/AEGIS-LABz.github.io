# Portfolio design contract

Purpose: introduce Sarvesh Sehra through the four pinned public projects and let visitors inspect the work, try a demo, read source, or make contact through GitHub.

Audience: collaborators, project reviewers and people evaluating technical/product judgment. Primary action: explore a project case study. Secondary actions: open the live project, inspect source, visit GitHub.

Direction: an editorial engineering portfolio. Graphite and warm white, signal orange with project-specific secondary colors; strong Manrope typography, fine diagrams and real product screenshots. Memorable detail: a navigable project constellation, echoed in the architecture explorer and profile artwork.

Hierarchy: personal hero and project map; four selected projects; interactive architecture explorer; concrete engineering principles; about and capability map; repository activity; contact. Four substantial case-study pages and a printable project sheet provide depth without crowding the home page.

Viewports: 390x844 and 1440x1000, plus 360px narrow layout checks. Body at least 16px; visible focus, semantic navigation, keyboard-operable filters/tabs/dialog, 44px control targets, reduced-motion support. All primary content is static HTML; JavaScript enhances navigation and exploration.

Facts: use current public README/source evidence. Describe TerraPlan as a team project and research prototype; crop assumptions are unverified. SourcePilot is a hackathon MVP. Semester Desk and BeastScraper use custom source-available terms. Do not publish private projects, credentials, invented experience, customer metrics, awards, availability or endorsements.

Content states: project filtering has an explicit empty result and reset; repository activity has loading, success, cached/partial and retryable error states; project-image errors have a fallback label; copy-handle success and failure have visible feedback. Permission/login state is not applicable: the portfolio has no account or privileged actions. External demos explain provider/backend requirements in their case studies.

Hosting: user explicitly requested https://aegis-labz.github.io, so publish a buildless static site through the matching GitHub Pages repository. No Sites hosting registration or unrelated domain. Self-host assets and fonts with notices. Do not change project application storage, backend settings or existing project deployments.
