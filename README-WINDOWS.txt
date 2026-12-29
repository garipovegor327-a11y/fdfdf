LUX+ LAUNCHER — WINDOWS BUILD

IMPORTANT
This archive contains a desktop UI prototype and Windows packaging setup.
It is not yet a complete Minecraft launcher: it does not download or launch
Minecraft, install mods/resource packs, or synchronize skins/cosmetics.

BUILD A WINDOWS INSTALLER (.exe)
1. Install Node.js LTS on a Windows PC: https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted "lux-plus-launcher" folder in VS Code.
4. Open Terminal > New Terminal.
5. Run: npm.cmd install
6. Run: npm.cmd run dist:win
7. When finished, find the installer in the "release" folder.

BUILD A PORTABLE EXE
After step 5, run: npm.cmd run dist:portable
The portable EXE will be in the "release" folder.

If npm install reports ECONNRESET, it is a network connection problem.
Try another network (for example, a phone hotspot), disable VPN/proxy
temporarily if applicable, then run npm.cmd install again.

The Windows installer is unsigned. Windows may show a SmartScreen warning.
Only run builds you trust. Do not distribute this prototype as a finished
Minecraft launcher; actual Minecraft downloading/launching is not implemented.
