const SOUNDS = [
  { id: "c1", name: "C1", key: "Q", file: "28.mp3" },
  { id: "d1", name: "D1", key: "W", file: "29.mp3" },
  { id: "e1", name: "E1", key: "E", file: "30.mp3" },
  { id: "f1", name: "F1", key: "A", file: "31.mp3" },
  { id: "g1", name: "G1", key: "S", file: "32.mp3" },
  { id: "a1", name: "A1", key: "D", file: "33.mp3" },
  { id: "b1", name: "B1", key: "C", file: "34.mp3" },

  { id: "c2", name: "C2", key: "R", file: "35.mp3" },
  { id: "d2", name: "D2", key: "T", file: "36.mp3" },
  { id: "e2", name: "E2", key: "Y", file: "37.mp3" },
  { id: "f2", name: "F2", key: "F", file: "38.mp3" },
  { id: "g2", name: "G2", key: "G", file: "39.mp3" },
  { id: "a2", name: "A2", key: "H", file: "40.mp3" },
  { id: "b2", name: "B2", key: "B", file: "41.mp3" },

  { id: "c3", name: "C3", key: "U", file: "42.mp3" },
  { id: "d3", name: "D3", key: "I", file: "43.mp3" },
  { id: "e3", name: "E3", key: "O", file: "44.mp3" },
  { id: "f3", name: "F3", key: "J", file: "45.mp3" },
  { id: "g3", name: "G3", key: "K", file: "46.mp3" },
  { id: "a3", name: "A3", key: "L", file: "47.mp3" },
  { id: "b3", name: "B3", key: "M", file: "48.mp3" },
  // { id: "c4", name: "C4", key: "C", file: "49.mp3" },
  // { id: "d4", name: "D4", key: "V", file: "50.mp3" },
  // { id: "e4", name: "E4", key: "B", file: "51.mp3" },
  // { id: "f4", name: "F4", key: "N", file: "52.mp3" },
  // { id: "g4", name: "G4", key: "M", file: "53.mp3" },
  // { id: "a4", name: "A2", key: "Y", file: "54.mp3" },
  // { id: "b4", name: "B2", key: "U", file: "55.mp3" },
  // { id: "c5", name: "C2", key: "Q", file: "56.mp3" },
  // { id: "d5", name: "D2", key: "W", file: "57.mp3" },
  // { id: "e5", name: "E2", key: "E", file: "58.mp3" },
  // { id: "f5", name: "F2", key: "R", file: "59.mp3" },
  // { id: "g5", name: "G2", key: "T", file: "60.mp3" },
  // { id: "a5", name: "A2", key: "Y", file: "61.mp3" },
  // { id: "b5", name: "B2", key: "U", file: "62.mp3" },
  // { id: "c6", name: "B2", key: "U", file: "63.mp3" },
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
