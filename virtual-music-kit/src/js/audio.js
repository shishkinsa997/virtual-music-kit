import { SOUNDS, state } from "./constants.js";

function getSoundSrc(fileName) {
  const base =
    (import.meta && import.meta.env && import.meta.env.BASE_URL) || "/";
  return `${base}sounds/${fileName}`;
}

export function initAudio() {
  state.audioElements = SOUNDS.map((s) => {
    const audio = new Audio();
    audio.src = getSoundSrc(s.file);
    audio.preload = "auto";
    audio.setAttribute("data-id", s.id);
    return audio;
  });
}

export function playSound(index) {
  const audio = state.audioElements[index];
  if (!audio) return;
  try {
    audio.currentTime = 0;
  } catch (e) {}
  void audio.play();
}
