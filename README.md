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

## Limitations

Pressing toward a side the window is already tiled to always restores it, so
these shortcuts no longer move tiled windows to the next monitor.

## License

GPL-2.0-or-later
