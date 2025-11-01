import { SOUNDS } from "./constants.js";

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

const editIconUrl = new URL(
  "../assets/img/edit.svg",
  import.meta.url
).toString();

function letterToCode(letter) {
  const upper = String(letter || "").toUpperCase();
  return /^[A-Z]$/.test(upper) ? `Key${upper}` : "";
}

function findIndexByCode(code) {
  for (let i = 0; i < SOUNDS.length; i++) {
    if (letterToCode(SOUNDS[i].key) === code) {
      console.log(i);
      return i;
    }
  }
  return null;
}

export { el, editIconUrl, letterToCode, findIndexByCode };
