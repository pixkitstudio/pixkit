# Pixkit Privacy & Network Behavior

Pixkit is an offline-first Windows desktop app. You do not need an account to use it, and your artwork stays on your computer.

---

## Local Storage

When you work in Pixkit, all files stay on your machine:

- Project files (.pxk) are saved wherever you choose through the standard Windows Save dialog.
- Autosave and crash recovery data are kept under %LOCALAPPDATA%\com.pixkit.workspace\ (workspace_storage, recovery, and local error logs). Recovery snapshots are removed after a clean save or exit.
- If you connect an itch.io account in the Publishing Manager, your API token is encrypted using Windows DPAPI (CryptProtectData) and never stored in plain text.

---

## Network Connections

Pixkit works fully offline. It only makes outbound HTTPS requests in three situations:

1. Software Updates (api.github.com / github.com) — checks pixkitstudio/pixkit releases when you click Help -> Check for Updates, or once at startup if enabled in Preferences. Installers are verified with SHA-256 before running.
2. itch.io Publishing (api.itch.io / broth.itch.zone) — only active when you manually configure and trigger publishing or Butler setup inside the Publishing Manager.
3. Optional Usage Analytics (eu.i.posthog.com) — disabled by default and never loaded unless you explicitly opt in.

---

## Optional Usage Analytics & Crash Diagnostics

On first launch, Pixkit asks whether you want to enable anonymous usage analytics. If you decline or leave it off in Preferences -> Privacy & Analytics, the analytics module is never loaded and zero data is sent.

When enabled, Pixkit only sends:
- A randomly generated local UUID for counting sessions
- App version and OS family (Windows, macOS, or Linux)
- Basic action counts (app launch, project created/saved/exported with format name, active tool category)
- Sanitized error diagnostics (error type, scrubbed message, and scrubbed stack lines)

Pixkit never collects pixel buffers, layers, palettes, 3D models, exported files, project names, filenames, local paths, names, emails, IP addresses, MAC addresses, hardware serials, keystrokes, text notes, screenshots, or session recordings.

You can read the filtering code directly in [privacySanitizer.ts](transparency/privacySanitizer.ts).

---

## App Permissions

Pixkit runs on Tauri v2 with a minimal permission manifest ([default.json](capabilities/default.json)):
- Only basic window actions (minimize, maximize, close, window dragging) and internal events are allowed.
- General shell execution and unrestricted filesystem access are disabled.
- File opening and saving go through native Windows dialogs, and dropped files are checked by file signature before reading.
