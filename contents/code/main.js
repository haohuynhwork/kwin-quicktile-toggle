// Restore Tiling: press Meta+Arrow twice to tile and then restore a window,
// like quick tiling worked in Plasma 5.

// window.internalId -> maximizeMode before the window was first tiled
const savedMaximize = new Map();

const EPS = 0.001;

// Whether the window's current tile touches the given side of the screen
// (and does not span the whole axis), e.g. a top-left tile is both "left" and "up".
function tileIsOnSide(tile, dir) {
    const g = tile.relativeGeometry;
    switch (dir) {
    case "left":
        return g.width < 1 - EPS && g.x < EPS;
    case "right":
        return g.width < 1 - EPS && g.x + g.width > 1 - EPS;
    case "up":
        return g.height < 1 - EPS && g.y < EPS;
    case "down":
        return g.height < 1 - EPS && g.y + g.height > 1 - EPS;
    }
    return false;
}

function toggle(dir, slot) {
    const w = workspace.activeWindow;
    if (!w || !w.normalWindow || !w.moveable) {
        return;
    }
    const id = w.internalId.toString();

    if (w.tile && tileIsOnSide(w.tile, dir)) {
        // Already tiled towards this side: restore instead of letting KWin
        // shift the window to the next screen. Untiling restores the geometry
        // from before tiling; a window that was maximized is maximized again.
        const mode = savedMaximize.get(id);
        w.tile.unmanage(w);
        if (mode) {
            w.setMaximize((mode & 1) !== 0, (mode & 2) !== 0);
        }
        savedMaximize.delete(id);
        return;
    }

    // Remember the maximize state only when tiling from an untiled window,
    // so moving between tiles keeps the original state.
    if (!w.tile) {
        savedMaximize.set(id, w.maximizeMode);
    }
    workspace[slot]();
    if (!w.tile) {
        savedMaximize.delete(id);
    }
}

registerShortcut("RestoreTilingLeft", "Restore Tiling: Tile Left / Restore", "Meta+Left",
                 () => toggle("left", "slotWindowQuickTileLeft"));
registerShortcut("RestoreTilingRight", "Restore Tiling: Tile Right / Restore", "Meta+Right",
                 () => toggle("right", "slotWindowQuickTileRight"));
registerShortcut("RestoreTilingUp", "Restore Tiling: Tile Top / Restore", "Meta+Up",
                 () => toggle("up", "slotWindowQuickTileTop"));
registerShortcut("RestoreTilingDown", "Restore Tiling: Tile Bottom / Restore", "Meta+Down",
                 () => toggle("down", "slotWindowQuickTileBottom"));

workspace.windowRemoved.connect(w => savedMaximize.delete(w.internalId.toString()));
