import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `FORMULA: LOCK-3 ANIMATION. TEMPLATE: [Style]+[Character sheet]+[Scene action]+[Camera]+[Motion]+[Sound]+seed N. WORKFLOW: 1) Sheet + ref image: Milo, small orange tabby, big green eyes, blue knitted scarf (Midjourney v7). 2) Scenes in Runway Gen-4, image-to-video, ref image + seed 424242 in EVERY scene. 3) Edit CapCut, upscale Topaz. 4) Sound: ElevenLabs + Audacity. CHARACTER LOCK: same sheet + seed 424242 + ref image every prompt; never re-describe Milo. SOUND LOCK: one voice per character — Milo's warm meow (ElevenLabs voice "Milo", stability 0.5); rain -18dB, piano 60bpm -12dB, same mix all scenes. QUALITY LOCK: 9:16, 1080x1920, 24fps, Pixar-style 3D, soft warm lighting, slow dolly, motion 5/10. SCENES: 1) Milo walks alone in gentle rain, lantern unlit. 2) Lantern glows warm gold, rain turns to sparkles, Milo looks up. 3) Milo shares the light with friends under one big umbrella. CHECK: same Milo, seed, voice, style in every scene before export.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
