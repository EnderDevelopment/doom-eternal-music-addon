import { world, system } from "@minecraft/server";

// ---------------------------------------------------------------------------
// Global background music player.
//
// Default track is a vanilla in-game music sound. To use real Doom Eternal
// style audio, add a custom sound definition (sounds/sound_definitions.json +
// your OGG files) in a resource pack and set TRACK_ID below to its sound id,
// for example "doommusic.doom_eternal_theme".
// ---------------------------------------------------------------------------

const TRACK_ID = "doom_music.theme";
const INTERVAL_TICKS = 60 * 20; // replay the track every 60 seconds
const VOLUME = 1.0;
const PITCH = 1.0;

let enabled = true;

function playTrackFor(player) {
  try {
    player.playSound(TRACK_ID, { volume: VOLUME, pitch: PITCH });
  } catch {
    // Sound id missing in this pack: silently skip this player.
  }
}

function playForAll() {
  for (const player of world.getAllPlayers()) {
    playTrackFor(player);
  }
}

world.beforeEvents.chatSend.subscribe((event) => {
  const msg = event.message.trim().toLowerCase();
  if (msg !== "!doom on" && msg !== "!doom off") return;
  event.cancel = true;
  const turnOn = msg === "!doom on";
  system.run(() => {
    enabled = turnOn;
    if (turnOn) {
      playTrackFor(event.sender);
      event.sender.sendMessage("§aDoom music: ON");
    } else {
      event.sender.sendMessage("§cDoom music: OFF");
    }
  });
});

world.afterEvents.playerSpawn.subscribe(({ player }) => {
  system.runTimeout(() => {
    if (enabled) playTrackFor(player);
  }, 40);
});

playForAll();
system.runInterval(() => {
  if (enabled) playForAll();
}, INTERVAL_TICKS);
