const SOUNDS = [
  { id: "c4", name: "C4", key: "A", file: "C4.wav" },
  { id: "d4", name: "D4", key: "S", file: "D4.wav" },
  { id: "e4", name: "E4", key: "D", file: "E4.wav" },
  { id: "f4", name: "F4", key: "F", file: "F4.wav" },
  { id: "g4", name: "G4", key: "G", file: "G4.wav" },
  { id: "a4", name: "A4", key: "H", file: "A4.wav" },
  { id: "b4", name: "B4", key: "J", file: "B4.wav" },
];

const DELAY = 500;

const state = {
  pads: [],
  keyLabels: [],
  editInputs: [],
  audioElements: [],
  isLocked: false,
  sequenceInput: null,
  playButton: null,
};

export {
  SOUNDS,
  DELAY,
  state,
};
