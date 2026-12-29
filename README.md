# LUX+ Launcher — UI prototype

## Requirements
- Node.js 20+
- npm

## Start the web preview
```bash
npm install
npm run dev
```
Open the local URL shown by Vite.

## Start the Electron desktop shell
```bash
npm install
npm run desktop:dev
```

## Current prototype
- Modern dark LUX+ interface
- Navigation for home, mods, resource packs, skins, cosmetics and settings
- Modrinth search via its public API
- Local demo state for profile, selected cosmetics, version and RAM

## Important: what is not implemented yet
This is a runnable UI prototype, not yet a production Minecraft launcher.
- Microsoft account OAuth and secure token storage
- Downloading Minecraft versions, assets, libraries and Java runtime
- Installing Fabric / Forge / NeoForge and Modrinth projects into game instances
- Resource-pack file management
- Uploading and synchronizing skins
- LUX+ cosmetics visible to other LUX+ users

Cosmetics visible to other players require a companion Minecraft client mod (for example, Fabric) plus an authenticated LUX+ service that synchronizes equipped cosmetic IDs and renders them client-side. The launcher UI alone cannot make other players see wings/hats in Minecraft.
