import { el, editIconUrl } from "./utility.js";
import { SOUNDS, state } from "./constants.js";
import { setupEditButton } from "./keyEditor.js";
import { playSequence, validateSequence } from "./sequencePlayer.js";

export function buildUI(root) {
  // container
  const app = el("div", { id: "app" });

  //header
  const header = el("header", { className: "app__header" });
  const headerTitle = el("h1", {
    className: "header__title",
    text: "Virtual Music Kit",
  });
  const headerSubtutle = el("p", {
    className: "header__subtitle",
    text: "Play sounds by clicking pads or pressing keys. Edit keys with the pencil.",
  });

  header.appendChild(headerTitle);
  header.appendChild(headerSubtutle);
  app.appendChild(header);

  // main
  const main = el("main", { className: "app__main" });
  const instrument = el("div", { className: "instrument" });

  SOUNDS.forEach((s, idx) => {
    const pad = el("button", {
      className: "pad",
      attrs: { "data-index": String(idx), type: "button" },
    });
    pad.setAttribute("aria-label", `${s.name} key ${s.key}`);

    const label = el("div", { className: "pad__label" });
    const padNote = el("div", { className: "pad__note", text: s.name });
    const padKey = el("div", { className: "pad__key" });
    const keySpan = el("span", { className: "pad__key-span", text: s.key });

    label.appendChild(padNote);
    label.appendChild(padKey);
    padKey.appendChild(keySpan);
    pad.appendChild(label);

    // edit
    const editBtn = el("button", {
      className: "pad__edit",
      attrs: { type: "button", "aria-label": `edit ${s.name}` },
    });
    const editImg = el("img", {
      className: "pad__edit-icon",
      attrs: { src: editIconUrl, alt: "edit" },
    });
    editBtn.appendChild(editImg);
    pad.appendChild(editBtn);

    instrument.appendChild(pad);

    state.pads[idx] = pad;
    state.keyLabels[idx] = keySpan;

    setupEditButton(editBtn, idx);
  });

  main.appendChild(instrument);

  // sequence
  const sequenceControls = el("div", { className: "sequence" });

  const sequenceLabel = el("label", {
    className: "sequence-label",
    attrs: { for: "sequence-input" },
    text: "Enter sequence of keys:",
  });

  const sequenceInput = el("input", {
    className: "sequence-input",
    id: "sequence-input",
    attrs: {
      type: "text",
      placeholder: "Example: ASDFG",
      maxLength: "14",
    },
  });

  const sequenceBtn = el("button", {
    className: "sequence-btn",
    attrs: { type: "button" },
    text: "Play",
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

  app.appendChild(main);
  root.appendChild(app);
}
