import { SOUNDS, DELAY, state } from "./constants.js";
import { playSound } from "./audio.js";
import { findIndexByCode } from "./utility.js";

async function playSequence(sequence) {
  if (state.isLocked) return;
  const overlay = document.getElementById("overlay");

  state.isLocked = true;
  if (state.sequenceInput) state.sequenceInput.disabled = true;
  if (state.sequenceBtn) state.sequenceBtn.disabled = true;
  overlay.style.display = "block";

  const keys = sequence.toUpperCase().split("");

  for (let key of keys) {
    key = `Key${key}`;
    const index = findIndexByCode(key);
    if (index == null) continue;

    const pad = state.pads[index];
    if (pad) pad.classList.add("pad_active");

    playSound(index);
    await new Promise((resolve) => setTimeout(resolve, DELAY));

    pad.classList.remove("pad_active");
  }

  state.isLocked = false;
  if (state.sequenceInput) state.sequenceInput.disabled = false;
  if (state.sequenceBtn) state.sequenceBtn.disabled = false;
  overlay.style.display = "none";
}

function validateSequence(input) {
  const validKeys = SOUNDS.map((s) => s.key);
  const maxLength = SOUNDS.length * 2;
  let filtered = "";
  input.value = input.value.toUpperCase();

  for (const char of input.value) {
    if (validKeys.includes(char) && filtered.length < maxLength) {
      filtered += char;
    }
  }

  if (filtered !== input.value) {
    input.value = filtered;
  }
}

export { playSequence, validateSequence };
