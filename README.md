# Doom Eternal Music Add-on for Minecraft Bedrock Edition

Doom Eternal Music is a Minecraft Bedrock add-on that plays looping background music on every world, styled after the heavy industrial soundtrack of Doom Eternal. The add-on consists of a behavior pack with a script that automatically plays a music track for all players and repeats it continuously, plus a resource pack that defines the custom music sound. Players can toggle the music with simple chat commands, and the track plays automatically for anyone joining the world. Note: the actual Doom Eternal soundtrack is copyrighted audio and cannot be bundled, so you supply your own legally obtained OGG audio file.

## What it does

- Plays a background music track for every player in the world automatically.
- Repeats the track every 60 seconds so the music keeps looping.
- Plays the track for newly joined or respawned players too.
- Chat commands `!doom on` and `!doom off` let each player toggle the music.
- Ships with a sound definition (`doom_music.theme`) pointing to `sounds/music/doom_eternal_theme`.

## Important limitation

The copyrighted Doom Eternal track cannot be distributed with this add-on, and audio files cannot be generated as text. Until you add your own legally obtained audio file, the play calls fail silently and no sound is heard.

To hear music, place your OGG file in the resource pack at:

```
DoomEternalMusic_RP/sounds/music/doom_eternal_theme
```

The file name must match the entry in `DoomEternalMusic_RP/sounds/sound_definitions.json`, or you can edit that definition. You can also point the script at any vanilla sound by editing `TRACK_ID` in `DoomEternalMusic_BP/scripts/main.js` (for example `"music_menu"`).

## Install

1. Pack the two folders (`DoomEternalMusic_BP` and `DoomEternalMusic_RP`) into a `.mcaddon` file.
2. Open the `.mcaddon` on a device running Minecraft Bedrock Edition (minimum engine version 1.26.40) to import both packs.
3. In your world settings, activate the behavior pack. Activate the resource pack either per world or globally under Global Resources.
4. If you use custom audio, place your OGG file in the resource pack as described above before packing.
5. Join the world — the music starts automatically.

## Use

- Join any world with both packs active: the music track plays for all players and repeats every 60 seconds.
- Type `!doom on` in chat to turn the music on (and play it immediately).
- Type `!doom off` in chat to turn the music off; it stops replaying until re-enabled.
- Customize volume, pitch, replay interval, or the track ID in `DoomEternalMusic_BP/scripts/main.js` (`VOLUME`, `PITCH`, `INTERVAL_TICKS`, `TRACK_ID`).

## Requirements

- Minecraft Bedrock Edition with engine version 1.26.40 or higher.
- The Script API module `@minecraft/server` version 2.9.0 (declared automatically in the manifest).
- Both the behavior pack and the resource pack enabled.
- Your own legally obtained OGG audio file if you want real music instead of a vanilla sound.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/40888642-b4c8-48c0-9e1e-8fc2d2c29dd4?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=40888642-b4c8-48c0-9e1e-8fc2d2c29dd4
