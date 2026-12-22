# Herdr notification focus on GNOME 51

Use this companion with the Linux client in this fork, Ghostty with surface
cgroups enabled, and libnotify with support for default actions. Set
`delivery = "system"` under `[ui.toast]` in the Herdr client config.

From the fork root, install for the current desktop user with

```sh
uuid=herdr-focus@tala.family
dest="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions/$uuid"
install -d "$dest"
install -m 644 "contrib/$uuid/"{extension.js,routing.js,metadata.json} "$dest/"
```

Log out and back in so GNOME discovers the new extension. Run
`gnome-extensions enable herdr-focus@tala.family` and attach with the fork.
To disable window presentation, use `gnome-extensions disable herdr-focus@tala.family`.

The client validates the original endpoint, server boot and pane before requesting
window activation. The extension selects a Ghostty window by process ID and,
when needed, exact title. It never launches a terminal. Use one Herdr client per
Ghostty window. Hidden Ghostty tabs cannot be selected by the extension.
Missing or ambiguous windows leave desktop focus unchanged. Herdr still routes
the click internally without the extension. A separate nested Herdr inside a
Mosh terminal does not expose its inner pane IDs to the outer client.

Actions expire after one hour or when the client exits. Notifications without
a pane, on older libnotify, or beyond 32 pending actions are passive.

Run `gjs -m contrib/herdr-focus@tala.family/test.js` and
`cargo test --bin herdr notification`. For a desktop check, trigger an agent
notification in a background pane, switch to another application, then click
the banner. Check the focused machine and pane. Repeat after closing the
originating pane and confirm that the stale notification does nothing.
