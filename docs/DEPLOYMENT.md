# Local preview and owner-private hosting

Use Node.js 22+ and run npm start. No installation of packages is required. Open the exact loopback URL printed by the server. localhost and 127.0.0.1, different ports, different devices and different hosted domains have distinct browser progress.

Run npm test and npm run validate before packaging. The latter checks current content against docs/BASELINE_ITEMS.json and does not require Git history. Serve dist/ over HTTPS with correct JavaScript/JSON MIME types. The app needs Web Locks to allow editing safely.

The existing Site is bound in .openai/hosting.json. Preserve its project_id, static directory and owner-only access. The GitHub repository is private; repository privacy and hosting audience are separate. The owner-private Site may require ChatGPT email verification; GitHub login is not needed to study.

For an authorized Site update, use the Sites source helper with credentials in memory/stdin only, push the exact source, package unchanged checked assets and deploy the saved version through the owner-private operation. Never upload the textbook, source PDFs, research images/extracts, progress backups or credentials. Never merge the default branch, change visibility or deploy publicly without explicit approval.

Before moving origins or clearing data, export progress. Import validates both v1 and v2 backups, confirms replacement, preserves snapshots and labels missing historical evidence. The original v1 browser key is retained during automatic migration. Only one tab per origin edits progress at a time; close it and claim editing in another tab when needed.

Print / save PDF opens a same-tab document that survives reload. Student questions and rationale keys are separate; case context and source qualifications are included. Actual PDF export uses the browser's Print command.
