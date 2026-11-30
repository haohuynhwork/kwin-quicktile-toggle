# kwin-quicktile-toggle

A KWin script for Plasma 6 that makes quick tiling toggle, like it did in
Plasma 5: press Meta+Arrow to tile a window to that side, and press it again
toward a side the window is already on to restore its previous size and
position.

- Meta+Left, Meta+Left: tile left, then restore.
- Meta+Left, Meta+Up, Meta+Left: tile left, top-left, then restore.
- A window that was maximized before tiling is maximized again on restore.

## Install

From a `.kwinscript` package:

    kpackagetool6 --type=KWin/Script -i kwin-quicktile-toggle-1.0.kwinscript

From a checkout:

    kpackagetool6 --type=KWin/Script -i .

Then enable it in System Settings → Window Management → KWin Scripts.

## Shortcuts

KWin's built-in quick tile actions already use Meta+Arrow, so the script's
shortcuts start unbound. Either run:

    ./setup-shortcuts.sh            # move Meta+Arrow to this script
    ./setup-shortcuts.sh --revert   # give Meta+Arrow back to KWin

or set them in System Settings → Keyboard → Shortcuts → KWin: clear
"Quick Tile Window to the Left/Right/Top/Bottom" (and the "Custom Quick Tile"
variants), then assign Meta+Arrow to the "Restore Tiling" actions.

### Setting shortcuts from the command line

`setup-shortcuts.sh` changes the shortcuts through KDE's global shortcut
service over D-Bus, so they take effect immediately and are saved to
`~/.config/kglobalshortcutsrc`. It needs a running Plasma session and
`python3` with the `dbus` module.

Without Python, edit the config file. On Plasma 6 the shortcut service runs
inside KWin and may overwrite the file while it runs, so do this from a TTY or
another session, or log out and back in right after:

    for pair in Left:Left Right:Right Up:Top Down:Bottom; do
        arrow=${pair%%:*}; side=${pair##*:}
        kwriteconfig6 --file kglobalshortcutsrc --group kwin \
            --key "RestoreTiling$arrow" "Meta+$arrow,none,Restore Tiling: Tile $side / Restore"
        kwriteconfig6 --file kglobalshortcutsrc --group kwin \
            --key "Window Quick Tile $side" "none,Meta+$arrow,Quick Tile Window to the $side"
        kwriteconfig6 --file kglobalshortcutsrc --group kwin \
            --key "Window Custom Quick Tile $side" "none,none,Custom Quick Tile Window to the $side"
    done

Check the result with:

    grep -E "RestoreTiling|Quick Tile (Left|Right|Top|Bottom)=" ~/.config/kglobalshortcutsrc

## Limitations

Pressing toward a side the window is already tiled to always restores it, so
these shortcuts no longer move tiled windows to the next monitor.

## License

GPL-2.0-or-later
