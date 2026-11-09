# Preview and deployment

## Local preview

Install Node.js 22 or newer. No dependency installation is required.

```sh
npm start
```

Open the exact Local URL printed by the server (default `http://127.0.0.1:4173/`). The process binds to loopback, so it does not expose a server to the local network. Use the same origin each time to retain the same browser progress. `localhost` and `127.0.0.1` have separate browser storage.

The site fetches local JSON files and ES modules. Serve it over HTTP(S); double-clicking `index.html` is not supported. Stop the development server with Ctrl+C when finished. If a host sandbox prevents browser access, use the platform's authorized local preview/network mechanism rather than claiming testing succeeded.

## Static hosting

The complete site is `dist/`. Use a static host that serves `index.html`, CSS, ES modules and JSON. Relative asset paths allow deployment under a repository subpath. No build command, runtime secret or server database is required. A production server should return the correct JSON and JavaScript MIME types and support HTTPS.

The repository starts private. Hosting privacy is separate from repository privacy. No public deployment, visibility change or default-branch merge is authorized merely by creating this repository. Prepare the preview and tested changes, then obtain the user's explicit approval before a public release. Do not upload the textbook, source PDFs or personal progress backups. A private hosting preview may require the owner's authenticated session.

## Verify before publishing

```sh
npm test
npm run validate
```

Open the app at the intended base path. Check a study part, a selected-topic examination, a retake, resume, rationale review, an oral prompt and the printable output. Test desktop and phone widths. Confirm that the finite pool and local-storage limitations remain visible. The content verification report documents gaps; passing software checks does not establish independent clinical or psychometric validation.

## Backup and migration

From My progress, export the JSON backup before changing domains, clearing browser data or moving devices. Import on the new origin, confirming replacement after safeguarding existing data. No automatic synchronization is claimed.
