# Wait for Codex before starting Herdr

This Linux workaround protects the default Herdr session when Ghostty starts
before Wi-Fi is ready. It runs outside Herdr. An existing server or a snapshot
without Codex panes skips the network checks.

Review the paths at the top of `herdr-ready` before installing. This example
uses mise's global Herdr binary, standalone Codex in `~/.local/bin`, the
default Herdr config directory, Python 3, curl, and zsh.

```sh
python3 -m unittest -v
./herdr-ready --check
install -m 700 herdr-ready ~/.local/bin/herdr-ready
```

Set Ghostty's startup command with your actual absolute path.

```ini
initial-command = /home/YOUR_USER/.local/bin/herdr-ready
```

On cold start the launcher checks HTTPS connectivity and calls Codex
`account/read` over a temporary local app-server connection. It retries with
a delay capped at 15 seconds. Ctrl+C opens a local shell. If you need to
sign in again, use that shell and run `codex login` followed by `herdr-ready`.

The whole initial attach waits, including non-Codex panes. Direct launches
of Herdr bypass this wrapper. A connection loss after the checks can still
interrupt Codex. The launcher leaves the saved session file untouched and
cannot reconstruct previously lost pane mappings.
