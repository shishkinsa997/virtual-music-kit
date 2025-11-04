import { el, editIconUrl } from "./utility.js";
import { SOUNDS, state } from "./constants.js";
import { setupEditButton } from "./keyEditor.js";
import { playSequence, validateSequence } from "./sequencePlayer.js";
import { inputListener } from "./inputListener.js";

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
  const padSection1 = el("div", { className: "pad__section 1fr"});
  const padSection2 = el("div", { className: "pad__section 2fr"});
  const padSection3 = el("div", { className: "pad__section 3fr"});
    instrument.appendChild(padSection1);
    instrument.appendChild(padSection2);
    instrument.appendChild(padSection3);

  SOUNDS.forEach((s, idx) => {
    const pad = el("button", {
      className: "pad",
      id: `pad-${idx}`,
      attrs: { "data-index": String(idx), type: "button" },
    });
    pad.setAttribute("aria-label", `${s.name} key ${s.key}`);

    const label = el("div", { className: "pad__label" });
    const padNote = el("div", { className: "pad__note", text: s.name });
    const padKey = el("div", { className: "pad__key" });
    const keySpan = el("span", { className: "pad__key-span", text: s.key });

    if (pad.getAttribute('data-index') === 1) {
      pad.classList.add("pad_last");
    }

    if (pad.getAttribute('data-index') >= 0 && pad.getAttribute('data-index') < 7) {
      padSection1.appendChild(pad);
    }
    if (pad.getAttribute('data-index') >= 7 && pad.getAttribute('data-index') < 14) {
      padSection2.appendChild(pad);
    }
    if (pad.getAttribute('data-index') >= 14 && pad.getAttribute('data-index') < 22) {
      padSection3.appendChild(pad);
    }

    if ((idx + 1) % 7 === 0) {
      pad.classList.add("pad_last");
    }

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

    state.pads[idx] = pad;
    state.keyLabels[idx] = keySpan;

    setupEditButton(editBtn, idx);
  });

  main.appendChild(instrument);

  // sequence
  const sequenceControls = el("div", { className: "sequence" });
  const maxLength = SOUNDS.length * 2;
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
      maxLength: maxLength,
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

  // samples
  const samples = el("div", { className: "samples" });
  const samplesLabel = el("label", { className: "samples-label", text: "Samples:" });
  const sample1 = el("button", { className: "sample", text: "Mario", attrs : { value: "H/H/YH/M//D" } });
  const sample2 = el("button", { className: "sample", text: "Nokia", attrs : { value: "OIGH//BHWE//BGDC/G/G" } });
  const sample3 = el("button", { className: "sample", text: "Halloween", attrs : { value: "FIIFIIFIOIFIIFIIFIOIUYYUYYUYIYUYYUYYUYIY" } });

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

  //footer
  const footer = el("div", { className: "footer" });
  const footerYear = el("span", { className: "footer__year", text: "@2025" });
  const footerGithub = el("a", { className: "footer__github", attrs: { href: "https://github.com/shishkinsa997", target: "_blank" }, text: "GitHub" });
  const footerRSS = el("a", { className: "footer__rss", attrs: { href: "https://rs.school/", target: "_blank" }, text: "RS School" });
  footer.appendChild(footerYear);
  footer.appendChild(footerGithub);
  footer.appendChild(footerRSS);
  app.appendChild(footer);

  //overlay
  const overlay = el("div", { id: "overlay" });
  root.appendChild(overlay);

  root.appendChild(app);
  inputListener(0);
}
