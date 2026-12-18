---
name: browser-harness
description: Control a real browser through CDP for interactive browsing, logged-in sessions, and JavaScript pages.
---

# Browser Harness

Based on [browser-use/browser-harness](https://github.com/browser-use/browser-harness), MIT licensed.

Use a browser only when interaction, JavaScript rendering, or the user's signed-in session is needed. Use HTTP tools for public pages that can be fetched directly.

## Use

Run `browser-use` with a Python heredoc. Set `BROWSER_USE_HEADLESS=1`; the app keeps browser windows hidden. Helpers are preloaded.

```bash
browser-use <<'PY'
new_tab("https://example.com")
wait_for_load()
print(page_info())
PY
```

- Use the accessibility tree first. Filter it before printing; it can contain thousands of nodes.
- Click by accessibility node coordinates, then verify with `page_info()` or targeted `js(...)`.
- Use screenshots only when appearance or imagery matters. Save proof with `capture_screenshot(path)`.
- Call `wait_for_load()` after navigation. Use `js(...)` for DOM inspection when accessibility data is insufficient.
- Use heredocs for multi-line commands. `cdp("Input.insertText", text="hello")` sends CDP parameters as keywords.
- Your first `new_tab(url)` opens an agent-owned tab. Do not take a person's tab unless asked.
- Use `list_tabs()` to inspect ownership. Mark deliverables with `mark_tab(tab, "deliverable")`.
- Do not activate a tab unless the user asks to see it.
- For a needed password or secret, call `browser_fill_secret` with the field selector and a short prompt. The user enters it in a private modal; the value goes straight to the browser and is never returned to chat or saved.
- Stop for MFA, consent, or ambiguous account selection.
- Do not solve captchas manually or bypass website access controls.

## Setup

The app installs `browser-use` and its platform Chromium in an isolated Python environment when this skill is enabled. Run `browser-use --doctor` if setup fails. The current browser is headless and never shown directly to the user. Read the upstream [install guide](https://github.com/browser-use/browser-harness/blob/main/install.md) if Chrome CDP is unavailable.

Local Chrome requires remote debugging. Chrome may show a permission prompt. Never use or expose a CDP endpoint unless the user requested browser access.

After browser actions, call the deck `browser_screenshot` tool. It posts the captured image into chat; use it to show progress.

Further guides: [local Chrome](https://github.com/browser-use/browser-harness/blob/main/interaction-skills/local-chrome.md), [screenshots](https://github.com/browser-use/browser-harness/blob/main/interaction-skills/screenshots.md), [tabs](https://github.com/browser-use/browser-harness/blob/main/interaction-skills/tabs.md), [downloads](https://github.com/browser-use/browser-harness/blob/main/interaction-skills/downloads.md).
