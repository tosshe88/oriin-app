# oRIIN

A browser-based songwriting and music ideation prototype designed to help musicians explore lyrics, rhymes, chord progressions and creative ideas.

## Features in the prototype

- Song and lyric generation interface
- Rhyme finder and chord analysis interface
- Tempo and theme controls
- Creative studio and song export controls

## Development setup

The existing source is stored in the `Orinn` file and contains HTML, CSS and JavaScript. For local development, copy it to `index.html` in a working directory and serve that directory with a local HTTP server (for example, `python -m http.server 8000`). Open `http://localhost:8000` in a browser. The prototype uses external font and styling resources; some features depend on external AI APIs and require additional configuration. Do not commit credentials or deploy a long-lived API key in client-side JavaScript; use a secure backend before enabling API-backed features in a public deployment.

## Project status

This is an early prototype. Functionality and deployment have not yet been comprehensively tested. Contributions, issue reports and maintenance processes will be defined as the project develops.

## Licensing

An open-source licence has not yet been adopted. Public visibility alone does not grant permission to reuse or redistribute the source. Licensing and third-party rights must be reviewed before an open-source release.
