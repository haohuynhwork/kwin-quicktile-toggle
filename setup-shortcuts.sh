#!/bin/sh
# Bind Meta+Arrow to Quick Tile Toggle and unbind KWin's built-in quick tile
# actions from those keys. Run with --revert to restore KWin's defaults.
# Requires a running Plasma session and python3 with the dbus module.
exec python3 - "$@" <<'PY'
import sys
import dbus

revert = "--revert" in sys.argv[1:]

bus = dbus.SessionBus()
accel = dbus.Interface(bus.get_object("org.kde.kglobalaccel", "/kglobalaccel"),
                       "org.kde.KGlobalAccel")

META = 0x10000000
KEYS = {"Left": 0x01000012, "Up": 0x01000013, "Right": 0x01000014, "Down": 0x01000015}
SIDE = {"Left": "Left", "Right": "Right", "Up": "Top", "Down": "Bottom"}

def set_keys(action, key):
    keys = dbus.Array([], signature="(ai)")
    if key:
        keys.append(dbus.Struct([dbus.Array([key, 0, 0, 0], signature="i")]))
    accel.setForeignShortcutKeys(["kwin", action, "KWin", ""], keys)

for arrow, code in KEYS.items():
    key = META | code
    builtin = "Window Quick Tile " + SIDE[arrow]
    custom = "Window Custom Quick Tile " + SIDE[arrow]
    script = "RestoreTiling" + arrow
    if revert:
        set_keys(script, 0)
        set_keys(custom, 0)
        set_keys(builtin, key)
    else:
        set_keys(builtin, 0)
        set_keys(custom, 0)
        set_keys(script, key)

print("Restored KWin's default quick tile shortcuts." if revert
      else "Meta+Arrow now uses Quick Tile Toggle.")
PY
