# Tabl3

## N3twork Web release rule

Develop and test this app here. The public [N3twork dashboard](https://github.com/amarasades/n3twork-web) links to the app’s own Pages site. Keep application builds, editors and their service workers in the app repository.

For every user-facing release:

1. Verify the app’s Pages entry point, **N3twork home** navigation and the mobile Safari flow. Open a file from the dashboard, send a standalone note to a board, and check cancellation.
2. If the Pages path or case, deep links, storage keys, file schema, transfer protocol, permission handling or public instructions change, update the affected links, matching dashboard client and integration docs in `amarasades/n3twork-web` in the same release. Coordinate with the other app and N3twork server when a contract changes. Preserve existing file and board compatibility.
3. Record the app commit and verification outcome. For UI-only work with no integration change, record that the dashboard check passed or say what could not be verified. No dashboard code copy or cross-repository write credential is needed.
4. Publish only reviewed static files. Never commit personal files, pairing invitations, credentials, local database files or host identities. Keep service worker caches limited to the app path.

## Desktop and browser parity

The desktop and browser editions belong to this product. Keep the desktop app in its own product release process. The Safari dashboard links to Pages. Never copy a desktop installer, signing material or a desktop data folder into the dashboard.

Check file compatibility in both directions. Open desktop-created files in Safari and reopen browser exports on desktop. Device privileges come from the server for each paired client, independent of platform. A web check cannot stand in for a desktop packaging, file association or native integration test. Record any untested edition explicitly.
