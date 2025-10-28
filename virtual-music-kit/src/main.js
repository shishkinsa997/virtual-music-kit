import "./styles/main.scss";
import { buildUI } from "./js/ui.js";
import { initAudio } from "./js/audio.js";
import { inputListener } from "./js/inputListener.js";

document.addEventListener("DOMContentLoaded", () => {
  buildUI(document.body);
  initAudio();
  inputListener();
});
