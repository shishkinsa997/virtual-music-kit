import { playSound } from "./audio";
import { state } from "./constants";

export function inputListener() {
  function padDown() {
    state.pads.forEach((pad, index) => {
      pad.addEventListener("mousedown", () => {
        if (state.isLocked) return;
        playSound(index);
      });
    });
  }

  padDown();
}