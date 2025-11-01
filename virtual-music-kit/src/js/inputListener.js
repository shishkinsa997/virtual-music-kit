import { playSound } from "./audio";
import { letterToCode } from "./utility";
import { SOUNDS, state } from "./constants";

export function inputListener() {
  let activeIndex = null;

  function activatePad(index) {
    if (index == null) return;
    const pad = state.pads[index];
    if (!pad) return;
    pad.classList.add("pad_active");
  }

  function deactivatePad(index) {
    if (index == null) return;
    const pad = state.pads[index];
    if (!pad) return;
    pad.classList.remove("pad_active");
  }

  function findIndexByCode(code) {
    for (let i = 0; i < SOUNDS.length; i++) {
      if (letterToCode(SOUNDS[i].key) === code) {
        return i;
      }
    }
    return null;
  }

  // mouse
  state.pads.forEach((pad, index) => {
    pad.addEventListener("mousedown", (e) => {
      if (e.target.closest(".pad__edit")) return;
      if (state.isLocked) return;
      if (activeIndex !== null) return;
      activeIndex = index;
      activatePad(index);
      playSound(index);
      e.preventDefault();
    });

    pad.addEventListener("mouseup", () => {
      if (activeIndex === index) {
        deactivatePad(index);
        activeIndex = null;
      }
    });

    pad.addEventListener("mouseleave", () => {
      if (activeIndex === index) {
        deactivatePad(index);
        activeIndex = null;
      }
    });
  });

  // keyboard
  document.addEventListener("keydown", (e) => {
    if (state.isLocked) return;
    if (e.repeat) return;
    if (activeIndex !== null) return;
    const idx = findIndexByCode(e.code);
    if (idx == null) return;
    activeIndex = idx;
    activatePad(idx);
    playSound(idx);
  });

  document.addEventListener("keyup", (e) => {
    const idx = findIndexByCode(e.code);
    if (idx == null) return;
    if (activeIndex === idx) {
      deactivatePad(idx);
      activeIndex = null;
    }
  });
}
