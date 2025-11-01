import { el, letterToCode } from "./utility.js";
import { SOUNDS, state } from "./constants.js";

let currentEditIndex = null;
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
    currentEditIndex = null;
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

  currentEditIndex = index;
  const currentKey = SOUNDS[index].key;
  const padKey = document.querySelector(`[data-index="${index}"] .pad__key`);

  editInputContainer = el("div", { className: "edit-input-container" });

  editInput = el("input", {
    className: "edit-input",
    attrs: {
      type: "text",
      maxLength: "1",
      value: currentKey,
    },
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

export { setupEditButton };