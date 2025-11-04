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
  { id: "s", name: "pause", key: "/", file: "silent.mp3" },
];

const DELAY = 300;

const state = {
  pads: [],
  keyLabels: [],
  editInputs: [],
  audioElements: [],
  isLocked: false,
  sequenceInput: null,
  playButton: null,
  sample1: null,
  sample2: null,
};

export {
  SOUNDS,
  DELAY,
  state,
};
