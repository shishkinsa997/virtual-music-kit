(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
const SOUNDS = [
  { id: "c1", name: "C1", key: "Q", file: "28.mp3" },
  { id: "d1", name: "D1", key: "W", file: "30.mp3" },
  { id: "e1", name: "E1", key: "E", file: "32.mp3" },
  { id: "f1", name: "F1", key: "A", file: "34.mp3" },
  { id: "g1", name: "G1", key: "S", file: "36.mp3" },
  { id: "a1", name: "A1", key: "D", file: "38.mp3" },
  { id: "b1", name: "B1", key: "C", file: "40.mp3" },
  { id: "c2", name: "C2", key: "R", file: "42.mp3" },
  { id: "d2", name: "D2", key: "T", file: "43.mp3" },
  { id: "e2", name: "E2", key: "Y", file: "44.mp3" },
  { id: "f2", name: "F2", key: "F", file: "45.mp3" },
  { id: "g2", name: "G2", key: "G", file: "46.mp3" },
  { id: "a2", name: "A2", key: "H", file: "47.mp3" },
  { id: "b2", name: "B2", key: "B", file: "49.mp3" },
  { id: "c3", name: "C3", key: "U", file: "51.mp3" },
  { id: "d3", name: "D3", key: "I", file: "53.mp3" },
  { id: "e3", name: "E3", key: "O", file: "55.mp3" },
  { id: "f3", name: "F3", key: "J", file: "57.mp3" },
  { id: "g3", name: "G3", key: "K", file: "59.mp3" },
  { id: "a3", name: "A3", key: "L", file: "61.mp3" },
  { id: "b3", name: "B3", key: "M", file: "63.mp3" },
  { id: "s", name: "pause", key: "/", file: "silent.mp3" }
];
const DELAY = 300;
const state = {
  pads: [],
  keyLabels: [],
  editInputs: [],
  audioElements: [],
  isLocked: false,
  sequenceInput: null,
  sample1: null,
  sample2: null
};
function el(tag, options = {}) {
  const e = document.createElement(tag);
  if (options.className) e.className = options.className;
  if (options.id) e.id = options.id;
  if (options.text) e.textContent = options.text;
  if (options.html) e.innerHTML = options.html;
  if (options.attrs) {
    for (const k in options.attrs) e.setAttribute(k, options.attrs[k]);
  }
  return e;
}
const editIconUrl = new URL("data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15%206.5L17.5%209M11%2020H20M4%2020V17.5L16.75%204.75C17.4404%204.05964%2018.5596%204.05964%2019.25%204.75V4.75C19.9404%205.44036%2019.9404%206.55964%2019.25%207.25L6.5%2020H4Z'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/svg%3e", import.meta.url).toString();
function letterToCode(letter) {
  const upper = String(letter || "").toUpperCase();
  return /^[A-ZА-Я]$/.test(upper) ? `Key${upper}` : "Key/";
}
function findIndexByCode(code) {
  console.log(code);
  for (let i = 0; i < SOUNDS.length; i++) {
    if (letterToCode(SOUNDS[i].key) === code) {
      return i;
    }
  }
  return null;
}
let editInput = null;
let editInputContainer = null;
function isMultiKey(newKey, excludeIndex) {
  const upperKey = String(newKey || "").toUpperCase();
  for (let i = 0; i < SOUNDS.length; i++) {
    if (i === excludeIndex) continue;
    if (String(SOUNDS[i].key).toUpperCase() === upperKey) {
      return true;
    }
  }
  return false;
}
function hideEdit() {
  if (editInputContainer) {
    editInputContainer.remove();
    editInputContainer = null;
    editInput = null;
  }
}
function updateKey(index, newKey) {
  const upperKey = String(newKey || "").toUpperCase();
  SOUNDS[index].key = upperKey;
  if (state.keyLabels[index]) {
    state.keyLabels[index].textContent = upperKey;
  }
}
function showEditInput(index) {
  hideEdit();
  const currentKey = SOUNDS[index].key;
  const padKey = document.querySelector(`[data-index="${index}"] .pad__key`);
  editInputContainer = el("div", { className: "edit-input-container" });
  editInput = el("input", {
    className: "edit-input",
    attrs: {
      type: "text",
      maxLength: "1",
      value: currentKey
    }
  });
  editInputContainer.appendChild(editInput);
  padKey.appendChild(editInputContainer);
  editInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.toUpperCase();
    const value = e.target.value;
    if (value === "") {
      e.target.value = "";
      return;
    }
    if (!letterToCode(value)) {
      e.target.value = currentKey;
      return;
    }
  });
  editInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const newKey = e.target.value.toUpperCase().trim();
      if (!letterToCode(newKey)) {
        hideEdit();
        return;
      }
      if (isMultiKey(newKey, index)) {
        editInput.focus();
        return;
      }
      updateKey(index, newKey);
      hideEdit();
    } else if (e.key === "Escape") {
      hideEdit();
    }
  });
  setTimeout(() => {
    editInput.focus();
    editInput.select();
  }, 0);
  state.editInputs[index] = editInput;
}
function setupEditButton(editBtn, index) {
  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showEditInput(index);
  });
}
const __vite_import_meta_env__ = { "BASE_URL": "/virtual-music-kit/", "DEV": false, "MODE": "production", "PROD": true, "SSR": false };
function getSoundSrc(fileName) {
  const base = import.meta && __vite_import_meta_env__ && "/virtual-music-kit/" || "/";
  return `${base}sounds/${fileName}`;
}
function initAudio() {
  state.audioElements = SOUNDS.map((s) => {
    const audio = new Audio();
    audio.src = getSoundSrc(s.file);
    audio.preload = "auto";
    audio.setAttribute("data-id", s.id);
    return audio;
  });
}
function playSound(index) {
  const audio = state.audioElements[index];
  if (!audio) return;
  try {
    audio.currentTime = 0;
  } catch (e) {
  }
  void audio.play();
}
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
function inputListener() {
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
function buildUI(root) {
  const app = el("div", { id: "app" });
  const header = el("header", { className: "app__header" });
  const headerTitle = el("h1", {
    className: "header__title",
    text: "Virtual Music Kit"
  });
  const headerSubtutle = el("p", {
    className: "header__subtitle",
    text: "Play sounds by clicking pads or pressing keys. Edit keys with the pencil."
  });
  header.appendChild(headerTitle);
  header.appendChild(headerSubtutle);
  app.appendChild(header);
  const main = el("main", { className: "app__main" });
  const instrument = el("div", { className: "instrument" });
  const padSection1 = el("div", { className: "pad__section 1fr" });
  const padSection2 = el("div", { className: "pad__section 2fr" });
  const padSection3 = el("div", { className: "pad__section 3fr" });
  instrument.appendChild(padSection1);
  instrument.appendChild(padSection2);
  instrument.appendChild(padSection3);
  SOUNDS.forEach((s, idx) => {
    const pad = el("button", {
      className: "pad",
      id: `pad-${idx}`,
      attrs: { "data-index": String(idx), type: "button" }
    });
    pad.setAttribute("aria-label", `${s.name} key ${s.key}`);
    const label = el("div", { className: "pad__label" });
    const padNote = el("div", { className: "pad__note", text: s.name });
    const padKey = el("div", { className: "pad__key" });
    const keySpan = el("span", { className: "pad__key-span", text: s.key });
    if (pad.getAttribute("data-index") === 1) {
      pad.classList.add("pad_last");
    }
    if (pad.getAttribute("data-index") >= 0 && pad.getAttribute("data-index") < 7) {
      padSection1.appendChild(pad);
    }
    if (pad.getAttribute("data-index") >= 7 && pad.getAttribute("data-index") < 14) {
      padSection2.appendChild(pad);
    }
    if (pad.getAttribute("data-index") >= 14 && pad.getAttribute("data-index") < 22) {
      padSection3.appendChild(pad);
    }
    if ((idx + 1) % 7 === 0) {
      pad.classList.add("pad_last");
    }
    label.appendChild(padNote);
    label.appendChild(padKey);
    padKey.appendChild(keySpan);
    pad.appendChild(label);
    const editBtn = el("button", {
      className: "pad__edit",
      attrs: { type: "button", "aria-label": `edit ${s.name}` }
    });
    const editImg = el("img", {
      className: "pad__edit-icon",
      attrs: { src: editIconUrl, alt: "edit" }
    });
    editBtn.appendChild(editImg);
    pad.appendChild(editBtn);
    state.pads[idx] = pad;
    state.keyLabels[idx] = keySpan;
    setupEditButton(editBtn, idx);
  });
  main.appendChild(instrument);
  const sequenceControls = el("div", { className: "sequence" });
  const maxLength = SOUNDS.length * 2;
  const sequenceLabel = el("label", {
    className: "sequence-label",
    attrs: { for: "sequence-input" },
    text: "Enter sequence of keys:"
  });
  const sequenceInput = el("input", {
    className: "sequence-input",
    id: "sequence-input",
    attrs: {
      type: "text",
      placeholder: "Example: ASDFG",
      maxLength
    }
  });
  const sequenceBtn = el("button", {
    className: "sequence-btn",
    attrs: { type: "button" },
    text: "Play"
  });
  state.sequenceInput = sequenceInput;
  state.sequenceBtn = sequenceBtn;
  sequenceInput.addEventListener("input", () => {
    validateSequence(sequenceInput);
  });
  sequenceBtn.addEventListener("click", () => {
    const sequence = sequenceInput.value.trim();
    if (sequence) {
      playSequence(sequence);
    }
  });
  sequenceControls.appendChild(sequenceLabel);
  sequenceControls.appendChild(sequenceInput);
  sequenceControls.appendChild(sequenceBtn);
  main.appendChild(sequenceControls);
  const samples = el("div", { className: "samples" });
  const samplesLabel = el("label", { className: "samples-label", text: "Samples:" });
  const sample1 = el("button", { className: "sample", text: "Mario", attrs: { value: "H/H/YH/M//D" } });
  const sample2 = el("button", { className: "sample", text: "Nokia", attrs: { value: "OIGH//BHWE//BGDC/G/G" } });
  const sample3 = el("button", { className: "sample", text: "Halloween", attrs: { value: "FIIFIIFIOIFIIFIIFIOIUYYUYYUYIYUYYUYYUYIY" } });
  state.sample1 = sample1;
  state.sample2 = sample2;
  state.sample3 = sample3;
  sample1.addEventListener("click", () => {
    const sequence = sample1.value.trim();
    console.log(sequence);
    if (sequence) {
      playSequence(sequence);
    }
  });
  sample2.addEventListener("click", () => {
    const sequence = sample2.value.trim();
    console.log(sequence);
    if (sequence) {
      playSequence(sequence);
    }
  });
  sample3.addEventListener("click", () => {
    const sequence = sample3.value.trim();
    console.log(sequence);
    if (sequence) {
      playSequence(sequence);
    }
  });
  samples.appendChild(samplesLabel);
  samples.appendChild(sample1);
  samples.appendChild(sample2);
  samples.appendChild(sample3);
  main.appendChild(samples);
  app.appendChild(main);
  const footer = el("div", { className: "footer" });
  const footerYear = el("span", { className: "footer__year", text: "@2025" });
  const footerGithub = el("a", { className: "footer__github", attrs: { href: "https://github.com/shishkinsa997", target: "_blank" }, text: "GitHub" });
  const footerRSS = el("a", { className: "footer__rss", attrs: { href: "https://rs.school/", target: "_blank" }, text: "RS School" });
  footer.appendChild(footerYear);
  footer.appendChild(footerGithub);
  footer.appendChild(footerRSS);
  app.appendChild(footer);
  const overlay = el("div", { id: "overlay" });
  root.appendChild(overlay);
  root.appendChild(app);
  inputListener();
}
document.addEventListener("DOMContentLoaded", () => {
  buildUI(document.body);
  initAudio();
  inputListener();
});
