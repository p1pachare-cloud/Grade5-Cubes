// 10 Question Types x 10 Questions each = 100 Total Questions

export const QUESTION_BANK = [
  // --- Q1: count_cubes (10 questions, World 0) ---
  {
    id: "Q1_001", type: "count_cubes", world: 0, difficulty: 1,
    length: 2, width: 2, height: 2, volume: 8, missingSlot: "volume", unit: "cm",
    questionText: "A toy block stack is built 2 cubes long, 2 cubes wide, and 2 cubes tall. What is the volume?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [6, 8, 10, 12], correctAnswer: 8,
    hint1: "Count the cubes in one layer (2 × 2), then multiply by height (2).",
    hint2: "2 × 2 = 4 cubes in base. 4 × 2 = 8!", explanation: "2 × 2 × 2 = 8 cubic centimetres."
  },
  {
    id: "Q1_002", type: "count_cubes", world: 0, difficulty: 1,
    length: 3, width: 2, height: 2, volume: 12, missingSlot: "volume", unit: "cm",
    questionText: "A box is built from unit cubes: 3 long, 2 wide, and 2 tall. What is the volume?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [10, 11, 12, 14], correctAnswer: 12,
    hint1: "Count how many cubes are in one layer. Then count the layers.",
    hint2: "One layer has 3 × 2 = 6 cubes. There are 2 layers. 6 + 6 = 12!", explanation: "3 × 2 × 2 = 12 cubic centimetres."
  },
  {
    id: "Q1_003", type: "count_cubes", world: 0, difficulty: 1,
    length: 4, width: 2, height: 2, volume: 16, missingSlot: "volume", unit: "cm",
    questionText: "A container is 4 unit cubes long, 2 wide, and 2 tall. How many unit cubes are used?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [14, 16, 18, 20], correctAnswer: 16,
    hint1: "Base area = 4 × 2 = 8. Height is 2.", hint2: "8 × 2 = 16!", explanation: "4 × 2 × 2 = 16 cubic centimetres."
  },
  {
    id: "Q1_004", type: "count_cubes", world: 0, difficulty: 1,
    length: 3, width: 3, height: 2, volume: 18, missingSlot: "volume", unit: "cm",
    questionText: "Find the total number of unit cubes in a 3 × 3 × 2 stack.",
    visual: "cubeStack", cubeColor: "#e91e63", options: [12, 16, 18, 24], correctAnswer: 18,
    hint1: "Multiply length × width × height.", hint2: "3 × 3 = 9. 9 × 2 = 18!", explanation: "3 × 3 × 2 = 18 cubic centimetres."
  },
  {
    id: "Q1_005", type: "count_cubes", world: 0, difficulty: 1,
    length: 5, width: 2, height: 2, volume: 20, missingSlot: "volume", unit: "cm",
    questionText: "A rectangular block uses 5 × 2 cubes in each of its 2 layers. What is the total volume?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [18, 20, 22, 25], correctAnswer: 20,
    hint1: "5 × 2 = 10 cubes per layer.", hint2: "10 × 2 = 20!", explanation: "5 × 2 × 2 = 20 cubic centimetres."
  },
  {
    id: "Q1_006", type: "count_cubes", world: 0, difficulty: 2,
    length: 4, width: 3, height: 2, volume: 24, missingSlot: "volume", unit: "cm",
    questionText: "A stack of unit cubes is 4 long, 3 wide, and 2 tall. What is its volume?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [20, 22, 24, 28], correctAnswer: 24,
    hint1: "Multiply 4 × 3 to find base area.", hint2: "12 × 2 = 24!", explanation: "4 × 3 × 2 = 24 cubic centimetres."
  },
  {
    id: "Q1_007", type: "count_cubes", world: 0, difficulty: 2,
    length: 5, width: 3, height: 2, volume: 30, missingSlot: "volume", unit: "cm",
    questionText: "How many 1 cm unit cubes are needed to fill a box 5 cm long, 3 cm wide, and 2 cm tall?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [25, 30, 32, 35], correctAnswer: 30,
    hint1: "Base area = 15. Height = 2.", hint2: "15 × 2 = 30!", explanation: "5 × 3 × 2 = 30 cubic centimetres."
  },
  {
    id: "Q1_008", type: "count_cubes", world: 0, difficulty: 2,
    length: 4, width: 3, height: 3, volume: 36, missingSlot: "volume", unit: "cm",
    questionText: "Calculate the volume of a 4 × 3 × 3 unit cube prism.",
    visual: "cubeStack", cubeColor: "#e91e63", options: [32, 36, 40, 42], correctAnswer: 36,
    hint1: "Base area = 12. 3 layers high.", hint2: "12 × 3 = 36!", explanation: "4 × 3 × 3 = 36 cubic centimetres."
  },
  {
    id: "Q1_009", type: "count_cubes", world: 0, difficulty: 3,
    length: 5, width: 4, height: 2, volume: 40, missingSlot: "volume", unit: "cm",
    questionText: "A Tokyo toy crate has dimensions 5 × 4 × 2 unit cubes. What is the total volume?",
    visual: "cubeStack", cubeColor: "#e91e63", options: [36, 40, 44, 48], correctAnswer: 40,
    hint1: "5 × 4 = 20.", hint2: "20 × 2 = 40!", explanation: "5 × 4 × 2 = 40 cubic centimetres."
  },
  {
    id: "Q1_010", type: "count_cubes", world: 0, difficulty: 3,
    length: 6, width: 4, height: 2, volume: 48, missingSlot: "volume", unit: "cm",
    questionText: "Find the volume of a block built 6 long, 4 wide, and 2 tall.",
    visual: "cubeStack", cubeColor: "#e91e63", options: [40, 44, 48, 52], correctAnswer: 48,
    hint1: "6 × 4 = 24 per layer.", hint2: "24 × 2 = 48!", explanation: "6 × 4 × 2 = 48 cubic centimetres."
  },

  // --- Q2: picture_volume (10 questions, World 1) ---
  {
    id: "Q2_001", type: "picture_volume", world: 1, difficulty: 1,
    length: 3, width: 2, height: 3, volume: 18, missingSlot: "volume", unit: "cm",
    questionText: "Which volume matches a stack that is 3 long, 2 wide, and 3 tall?",
    visual: "picture", cubeColor: "#f57c00", options: [14, 16, 18, 20], correctAnswer: 18,
    hint1: "Multiply length × width × height.", hint2: "3 × 2 = 6; 6 × 3 = 18!", explanation: "3 × 2 × 3 = 18."
  },
  {
    id: "Q2_002", type: "picture_volume", world: 1, difficulty: 1,
    length: 4, width: 2, height: 3, volume: 24, missingSlot: "volume", unit: "cm",
    questionText: "Identify the volume of a Cairo market box with 4 × 2 base and 3 layers.",
    visual: "picture", cubeColor: "#f57c00", options: [20, 24, 26, 28], correctAnswer: 24,
    hint1: "4 × 2 = 8 per layer.", hint2: "8 × 3 = 24!", explanation: "4 × 2 × 3 = 24."
  },
  {
    id: "Q2_003", type: "picture_volume", world: 1, difficulty: 1,
    length: 5, width: 2, height: 3, volume: 30, missingSlot: "volume", unit: "cm",
    questionText: "What is the volume of a 5 × 2 × 3 cube stack shown in Cairo?",
    visual: "picture", cubeColor: "#f57c00", options: [25, 28, 30, 35], correctAnswer: 30,
    hint1: "5 × 2 = 10.", hint2: "10 × 3 = 30!", explanation: "5 × 2 × 3 = 30."
  },
  {
    id: "Q2_004", type: "picture_volume", world: 1, difficulty: 2,
    length: 4, width: 4, height: 2, volume: 32, missingSlot: "volume", unit: "cm",
    questionText: "Find the volume of a square-base stack 4 long, 4 wide, and 2 tall.",
    visual: "picture", cubeColor: "#f57c00", options: [28, 32, 36, 40], correctAnswer: 32,
    hint1: "4 × 4 = 16.", hint2: "16 × 2 = 32!", explanation: "4 × 4 × 2 = 32."
  },
  {
    id: "Q2_005", type: "picture_volume", world: 1, difficulty: 2,
    length: 6, width: 3, height: 2, volume: 36, missingSlot: "volume", unit: "cm",
    questionText: "What volume corresponds to a 6 × 3 × 2 spice chest?",
    visual: "picture", cubeColor: "#f57c00", options: [30, 34, 36, 40], correctAnswer: 36,
    hint1: "6 × 3 = 18.", hint2: "18 × 2 = 36!", explanation: "6 × 3 × 2 = 36."
  },
  {
    id: "Q2_006", type: "picture_volume", world: 1, difficulty: 2,
    length: 5, width: 4, height: 2, volume: 40, missingSlot: "volume", unit: "cm",
    questionText: "Count the total capacity of a 5 × 4 × 2 stack.",
    visual: "picture", cubeColor: "#f57c00", options: [36, 40, 42, 45], correctAnswer: 40,
    hint1: "5 × 4 = 20.", hint2: "20 × 2 = 40!", explanation: "5 × 4 × 2 = 40."
  },
  {
    id: "Q2_007", type: "picture_volume", world: 1, difficulty: 2,
    length: 4, width: 3, height: 4, volume: 48, missingSlot: "volume", unit: "cm",
    questionText: "Find the volume for a prism measuring 4 × 3 × 4 cubes.",
    visual: "picture", cubeColor: "#f57c00", options: [44, 48, 52, 56], correctAnswer: 48,
    hint1: "4 × 3 = 12.", hint2: "12 × 4 = 48!", explanation: "4 × 3 × 4 = 48."
  },
  {
    id: "Q2_008", type: "picture_volume", world: 1, difficulty: 3,
    length: 5, width: 5, height: 2, volume: 50, missingSlot: "volume", unit: "cm",
    questionText: "What is the volume of a 5 × 5 base stack with 2 layers?",
    visual: "picture", cubeColor: "#f57c00", options: [45, 50, 55, 60], correctAnswer: 50,
    hint1: "5 × 5 = 25.", hint2: "25 × 2 = 50!", explanation: "5 × 5 × 2 = 50."
  },
  {
    id: "Q2_009", type: "picture_volume", world: 1, difficulty: 3,
    length: 6, width: 5, height: 2, volume: 60, missingSlot: "volume", unit: "cm",
    questionText: "Calculate total volume for a 6 × 5 × 2 market crate.",
    visual: "picture", cubeColor: "#f57c00", options: [54, 58, 60, 64], correctAnswer: 60,
    hint1: "6 × 5 = 30.", hint2: "30 × 2 = 60!", explanation: "6 × 5 × 2 = 60."
  },
  {
    id: "Q2_010", type: "picture_volume", world: 1, difficulty: 3,
    length: 6, width: 4, height: 3, volume: 72, missingSlot: "volume", unit: "cm",
    questionText: "Find the volume of a 6 × 4 × 3 unit cube stack.",
    visual: "picture", cubeColor: "#f57c00", options: [64, 70, 72, 78], correctAnswer: 72,
    hint1: "6 × 4 = 24.", hint2: "24 × 3 = 72!", explanation: "6 × 4 × 3 = 72."
  },

  // --- Q3: fill_total (10 questions, World 2) ---
  {
    id: "Q3_001", type: "fill_total", world: 2, difficulty: 1,
    length: 4, width: 3, height: 2, volume: 24, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 4 × 3 × 2 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [20, 22, 24, 26], correctAnswer: 24,
    hint1: "Multiply 4 × 3 first = 12.", hint2: "12 × 2 = 24!", explanation: "4 × 3 × 2 = 24."
  },
  {
    id: "Q3_002", type: "fill_total", world: 2, difficulty: 1,
    length: 5, width: 3, height: 2, volume: 30, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 5 × 3 × 2 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [25, 28, 30, 32], correctAnswer: 30,
    hint1: "5 × 3 = 15.", hint2: "15 × 2 = 30!", explanation: "5 × 3 × 2 = 30."
  },
  {
    id: "Q3_003", type: "fill_total", world: 2, difficulty: 1,
    length: 6, width: 2, height: 3, volume: 36, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 6 × 2 × 3 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [32, 36, 40, 44], correctAnswer: 36,
    hint1: "6 × 2 = 12.", hint2: "12 × 3 = 36!", explanation: "6 × 2 × 3 = 36."
  },
  {
    id: "Q3_004", type: "fill_total", world: 2, difficulty: 2,
    length: 7, width: 3, height: 2, volume: 42, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 7 × 3 × 2 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [38, 40, 42, 46], correctAnswer: 42,
    hint1: "7 × 3 = 21.", hint2: "21 × 2 = 42!", explanation: "7 × 3 × 2 = 42."
  },
  {
    id: "Q3_005", type: "fill_total", world: 2, difficulty: 2,
    length: 5, width: 4, height: 3, volume: 60, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 5 × 4 × 3 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [50, 55, 60, 65], correctAnswer: 60,
    hint1: "5 × 4 = 20.", hint2: "20 × 3 = 60!", explanation: "5 × 4 × 3 = 60."
  },
  {
    id: "Q3_006", type: "fill_total", world: 2, difficulty: 2,
    length: 8, width: 3, height: 3, volume: 72, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 8 × 3 × 3 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [64, 70, 72, 76], correctAnswer: 72,
    hint1: "8 × 3 = 24.", hint2: "24 × 3 = 72!", explanation: "8 × 3 × 3 = 72."
  },
  {
    id: "Q3_007", type: "fill_total", world: 2, difficulty: 2,
    length: 9, width: 4, height: 2, volume: 72, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 9 × 4 × 2 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [68, 72, 76, 80], correctAnswer: 72,
    hint1: "9 × 4 = 36.", hint2: "36 × 2 = 72!", explanation: "9 × 4 × 2 = 72."
  },
  {
    id: "Q3_008", type: "fill_total", world: 2, difficulty: 3,
    length: 10, width: 5, height: 2, volume: 100, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 10 × 5 × 2 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [90, 100, 110, 120], correctAnswer: 100,
    hint1: "10 × 5 = 50.", hint2: "50 × 2 = 100!", explanation: "10 × 5 × 2 = 100."
  },
  {
    id: "Q3_009", type: "fill_total", world: 2, difficulty: 3,
    length: 8, width: 5, height: 3, volume: 120, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 8 × 5 × 3 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [110, 115, 120, 125], correctAnswer: 120,
    hint1: "8 × 5 = 40.", hint2: "40 × 3 = 120!", explanation: "8 × 5 × 3 = 120."
  },
  {
    id: "Q3_010", type: "fill_total", world: 2, difficulty: 3,
    length: 12, width: 4, height: 3, volume: 144, missingSlot: "volume", unit: "cm",
    questionText: "Fill in the blank: 12 × 4 × 3 = ___ cubic units",
    visual: "equation", cubeColor: "#8e24aa", options: [132, 140, 144, 150], correctAnswer: 144,
    hint1: "12 × 4 = 48.", hint2: "48 × 3 = 144!", explanation: "12 × 4 × 3 = 144."
  },

  // --- Q4: fill_dimension (10 questions, World 3) ---
  {
    id: "Q4_001", type: "fill_dimension", world: 3, difficulty: 1,
    length: 5, width: 3, height: 2, volume: 30, missingSlot: "width", unit: "cm",
    questionText: "Find the missing dimension: 5 × ___ × 2 = 30",
    visual: "equation", cubeColor: "#43a047", options: [2, 3, 4, 5], correctAnswer: 3,
    hint1: "5 × 2 = 10. Think: 10 × ___ = 30.", hint2: "30 ÷ 10 = 3!", explanation: "5 × 3 × 2 = 30."
  },
  {
    id: "Q4_002", type: "fill_dimension", world: 3, difficulty: 1,
    length: 4, width: 2, height: 3, volume: 24, missingSlot: "height", unit: "cm",
    questionText: "Find the missing height: 4 × 2 × ___ = 24",
    visual: "equation", cubeColor: "#43a047", options: [2, 3, 4, 6], correctAnswer: 3,
    hint1: "4 × 2 = 8.", hint2: "24 ÷ 8 = 3!", explanation: "4 × 2 × 3 = 24."
  },
  {
    id: "Q4_003", type: "fill_dimension", world: 3, difficulty: 1,
    length: 6, width: 3, height: 2, volume: 36, missingSlot: "length", unit: "cm",
    questionText: "Find the missing length: ___ × 3 × 2 = 36",
    visual: "equation", cubeColor: "#43a047", options: [4, 5, 6, 8], correctAnswer: 6,
    hint1: "3 × 2 = 6.", hint2: "36 ÷ 6 = 6!", explanation: "6 × 3 × 2 = 36."
  },
  {
    id: "Q4_004", type: "fill_dimension", world: 3, difficulty: 2,
    length: 5, width: 4, height: 2, volume: 40, missingSlot: "width", unit: "cm",
    questionText: "Find the missing width: 5 × ___ × 2 = 40",
    visual: "equation", cubeColor: "#43a047", options: [3, 4, 5, 8], correctAnswer: 4,
    hint1: "5 × 2 = 10.", hint2: "40 ÷ 10 = 4!", explanation: "5 × 4 × 2 = 40."
  },
  {
    id: "Q4_005", type: "fill_dimension", world: 3, difficulty: 2,
    length: 6, width: 4, height: 2, volume: 48, missingSlot: "height", unit: "cm",
    questionText: "Find the missing height: 6 × 4 × ___ = 48",
    visual: "equation", cubeColor: "#43a047", options: [2, 3, 4, 8], correctAnswer: 2,
    hint1: "6 × 4 = 24.", hint2: "48 ÷ 24 = 2!", explanation: "6 × 4 × 2 = 48."
  },
  {
    id: "Q4_006", type: "fill_dimension", world: 3, difficulty: 2,
    length: 7, width: 3, height: 3, volume: 63, missingSlot: "length", unit: "cm",
    questionText: "Find the missing length: ___ × 3 × 3 = 63",
    visual: "equation", cubeColor: "#43a047", options: [6, 7, 8, 9], correctAnswer: 7,
    hint1: "3 × 3 = 9.", hint2: "63 ÷ 9 = 7!", explanation: "7 × 3 × 3 = 63."
  },
  {
    id: "Q4_007", type: "fill_dimension", world: 3, difficulty: 3,
    length: 8, width: 5, height: 2, volume: 80, missingSlot: "width", unit: "cm",
    questionText: "Find the missing width: 8 × ___ × 2 = 80",
    visual: "equation", cubeColor: "#43a047", options: [4, 5, 6, 10], correctAnswer: 5,
    hint1: "8 × 2 = 16.", hint2: "80 ÷ 16 = 5!", explanation: "8 × 5 × 2 = 80."
  },
  {
    id: "Q4_008", type: "fill_dimension", world: 3, difficulty: 3,
    length: 9, width: 4, height: 3, volume: 108, missingSlot: "height", unit: "cm",
    questionText: "Find the missing height: 9 × 4 × ___ = 108",
    visual: "equation", cubeColor: "#43a047", options: [2, 3, 4, 6], correctAnswer: 3,
    hint1: "9 × 4 = 36.", hint2: "108 ÷ 36 = 3!", explanation: "9 × 4 × 3 = 108."
  },
  {
    id: "Q4_009", type: "fill_dimension", world: 3, difficulty: 3,
    length: 10, width: 6, height: 2, volume: 120, missingSlot: "length", unit: "cm",
    questionText: "Find the missing length: ___ × 6 × 2 = 120",
    visual: "equation", cubeColor: "#43a047", options: [8, 10, 12, 15], correctAnswer: 10,
    hint1: "6 × 2 = 12.", hint2: "120 ÷ 12 = 10!", explanation: "10 × 6 × 2 = 120."
  },
  {
    id: "Q4_010", type: "fill_dimension", world: 3, difficulty: 3,
    length: 12, width: 5, height: 3, volume: 180, missingSlot: "width", unit: "cm",
    questionText: "Find the missing width: 12 × ___ × 3 = 180",
    visual: "equation", cubeColor: "#43a047", options: [4, 5, 6, 8], correctAnswer: 5,
    hint1: "12 × 3 = 36.", hint2: "180 ÷ 36 = 5!", explanation: "12 × 5 × 3 = 180."
  },

  // --- Q5: cube_side (10 questions, World 4) ---
  {
    id: "Q5_001", type: "cube_side", world: 4, difficulty: 1,
    length: 2, width: 2, height: 2, volume: 8, missingSlot: "length", unit: "cm",
    questionText: "A cube has a volume of 8 cubic centimetres. What is the length of each side?",
    visual: "equation", cubeColor: "#fb8c00", options: [2, 3, 4, 8], correctAnswer: 2,
    hint1: "Think: what number multiplied by itself three times gives 8?",
    hint2: "2 × 2 × 2 = 8!", explanation: "Each side is 2 cm long."
  },
  {
    id: "Q5_002", type: "cube_side", world: 4, difficulty: 1,
    length: 3, width: 3, height: 3, volume: 27, missingSlot: "length", unit: "cm",
    questionText: "A cube has a volume of 27 cubic centimetres. What is the length of each side?",
    visual: "equation", cubeColor: "#fb8c00", options: [2, 3, 4, 9], correctAnswer: 3,
    hint1: "Think: s × s × s = 27.", hint2: "3 × 3 × 3 = 27!", explanation: "Each side of the cube is 3 cm."
  },
  {
    id: "Q5_003", type: "cube_side", world: 4, difficulty: 2,
    length: 4, width: 4, height: 4, volume: 64, missingSlot: "length", unit: "cm",
    questionText: "A storage box is a perfect cube with volume 64 cm³. What is its side length?",
    visual: "equation", cubeColor: "#fb8c00", options: [3, 4, 6, 8], correctAnswer: 4,
    hint1: "Find s where s × s × s = 64.", hint2: "4 × 4 = 16; 16 × 4 = 64!", explanation: "Side length is 4 cm."
  },
  {
    id: "Q5_004", type: "cube_side", world: 4, difficulty: 2,
    length: 5, width: 5, height: 5, volume: 125, missingSlot: "length", unit: "cm",
    questionText: "What is the edge length of a cube whose volume is 125 cubic centimetres?",
    visual: "equation", cubeColor: "#fb8c00", options: [5, 10, 15, 25], correctAnswer: 5,
    hint1: "5 × 5 = 25.", hint2: "25 × 5 = 125!", explanation: "The side length is 5 cm."
  },
  {
    id: "Q5_005", type: "cube_side", world: 4, difficulty: 2,
    length: 6, width: 6, height: 6, volume: 216, missingSlot: "length", unit: "cm",
    questionText: "A dice block has a volume of 216 cm³. Find its side length.",
    visual: "equation", cubeColor: "#fb8c00", options: [4, 6, 8, 36], correctAnswer: 6,
    hint1: "6 × 6 = 36.", hint2: "36 × 6 = 216!", explanation: "The side length is 6 cm."
  },
  {
    id: "Q5_006", type: "cube_side", world: 4, difficulty: 3,
    length: 7, width: 7, height: 7, volume: 343, missingSlot: "length", unit: "cm",
    questionText: "A stone monument block has volume 343 m³. What is the side length of the cube?",
    visual: "equation", cubeColor: "#fb8c00", options: [6, 7, 8, 49], correctAnswer: 7,
    hint1: "7 × 7 = 49.", hint2: "49 × 7 = 343!", explanation: "The side length is 7 metres."
  },
  {
    id: "Q5_007", type: "cube_side", world: 4, difficulty: 3,
    length: 8, width: 8, height: 8, volume: 512, missingSlot: "length", unit: "cm",
    questionText: "Find the side length of a cube with volume 512 cm³.",
    visual: "equation", cubeColor: "#fb8c00", options: [6, 8, 12, 64], correctAnswer: 8,
    hint1: "8 × 8 = 64.", hint2: "64 × 8 = 512!", explanation: "Side length is 8 cm."
  },
  {
    id: "Q5_008", type: "cube_side", world: 4, difficulty: 3,
    length: 9, width: 9, height: 9, volume: 729, missingSlot: "length", unit: "cm",
    questionText: "What side length yields a cube volume of 729 cubic units?",
    visual: "equation", cubeColor: "#fb8c00", options: [7, 8, 9, 81], correctAnswer: 9,
    hint1: "9 × 9 = 81.", hint2: "81 × 9 = 729!", explanation: "Side length is 9 units."
  },
  {
    id: "Q5_009", type: "cube_side", world: 4, difficulty: 3,
    length: 10, width: 10, height: 10, volume: 1000, missingSlot: "length", unit: "cm",
    questionText: "A giant water cube holds 1000 m³ of water. How long is each side of the tank?",
    visual: "equation", cubeColor: "#fb8c00", options: [8, 10, 20, 100], correctAnswer: 10,
    hint1: "10 × 10 = 100.", hint2: "100 × 10 = 1000!", explanation: "Side length is 10 metres."
  },
  {
    id: "Q5_010", type: "cube_side", world: 4, difficulty: 3,
    length: 1, width: 1, height: 1, volume: 1, missingSlot: "length", unit: "cm",
    questionText: "A unit cube has a volume of 1 cm³. What is the side length?",
    visual: "equation", cubeColor: "#fb8c00", options: [1, 2, 3, 0], correctAnswer: 1,
    hint1: "1 × 1 × 1 = 1.", hint2: "Each edge is 1 cm!", explanation: "Side length is 1 cm."
  },

  // --- Q6: word_problem_vol (10 questions, World 5) ---
  {
    id: "Q6_001", type: "word_problem_vol", world: 5, difficulty: 1,
    length: 4, width: 3, height: 2, volume: 24, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "shipping crate",
    questionText: "Wei Ming is building a shipping crate 4 cm long, 3 cm wide, and 2 cm tall. What is its volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [18, 20, 24, 28], correctAnswer: 24,
    hint1: "Multiply length × width × height.", hint2: "4 × 3 = 12; 12 × 2 = 24!", explanation: "4 × 3 × 2 = 24 cubic centimetres."
  },
  {
    id: "Q6_002", type: "word_problem_vol", world: 5, difficulty: 1,
    length: 5, width: 4, height: 3, volume: 60, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "toy box",
    questionText: "Wei Ming packs a toy box 5 cm long, 4 cm wide, and 3 cm tall. What is the total volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [45, 55, 60, 65], correctAnswer: 60,
    hint1: "5 × 4 = 20.", hint2: "20 × 3 = 60!", explanation: "5 × 4 × 3 = 60 cubic centimetres."
  },
  {
    id: "Q6_003", type: "word_problem_vol", world: 5, difficulty: 2,
    length: 6, width: 3, height: 4, volume: 72, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "spice chest",
    questionText: "Wei Ming stores spices in a box 6 cm long, 3 cm wide, and 4 cm tall. Calculate the volume.",
    visual: "picture", cubeColor: "#1e88e5", options: [64, 70, 72, 80], correctAnswer: 72,
    hint1: "6 × 3 = 18.", hint2: "18 × 4 = 72!", explanation: "6 × 3 × 4 = 72 cubic centimetres."
  },
  {
    id: "Q6_004", type: "word_problem_vol", world: 5, difficulty: 2,
    length: 8, width: 5, height: 2, volume: 80, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "cargo box",
    questionText: "Wei Ming builds a cargo box 8 cm long, 5 cm wide, and 2 cm high. What is its volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [70, 75, 80, 85], correctAnswer: 80,
    hint1: "8 × 5 = 40.", hint2: "40 × 2 = 80!", explanation: "8 × 5 × 2 = 80 cubic centimetres."
  },
  {
    id: "Q6_005", type: "word_problem_vol", world: 5, difficulty: 2,
    length: 7, width: 4, height: 3, volume: 84, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "gift package",
    questionText: "Wei Ming wraps a gift package measuring 7 cm by 4 cm by 3 cm. What is its volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [76, 80, 84, 90], correctAnswer: 84,
    hint1: "7 × 4 = 28.", hint2: "28 × 3 = 84!", explanation: "7 × 4 × 3 = 84 cubic centimetres."
  },
  {
    id: "Q6_006", type: "word_problem_vol", world: 5, difficulty: 3,
    length: 9, width: 5, height: 2, volume: 90, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "aquarium tank",
    questionText: "Wei Ming builds a mini aquarium 9 cm long, 5 cm wide, and 2 cm deep. What is the capacity?",
    visual: "picture", cubeColor: "#1e88e5", options: [80, 85, 90, 100], correctAnswer: 90,
    hint1: "9 × 5 = 45.", hint2: "45 × 2 = 90!", explanation: "9 × 5 × 2 = 90 cubic centimetres."
  },
  {
    id: "Q6_007", type: "word_problem_vol", world: 5, difficulty: 3,
    length: 10, width: 4, height: 3, volume: 120, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "model skyscraper block",
    questionText: "Wei Ming stacks brick layers 10 long, 4 wide, and 3 high for a model building. Find volume.",
    visual: "picture", cubeColor: "#1e88e5", options: [110, 115, 120, 130], correctAnswer: 120,
    hint1: "10 × 4 = 40.", hint2: "40 × 3 = 120!", explanation: "10 × 4 × 3 = 120 cubic centimetres."
  },
  {
    id: "Q6_008", type: "word_problem_vol", world: 5, difficulty: 3,
    length: 8, width: 6, height: 3, volume: 144, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "cereal box",
    questionText: "Wei Ming designs a box 8 cm long, 6 cm wide, and 3 cm tall. What is the volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [136, 140, 144, 150], correctAnswer: 144,
    hint1: "8 × 6 = 48.", hint2: "48 × 3 = 144!", explanation: "8 × 6 × 3 = 144 cubic centimetres."
  },
  {
    id: "Q6_009", type: "word_problem_vol", world: 5, difficulty: 3,
    length: 11, width: 4, height: 4, volume: 176, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "storage crate",
    questionText: "Wei Ming packs a crate 11 cm long, 4 cm wide, and 4 cm high. What is its volume?",
    visual: "picture", cubeColor: "#1e88e5", options: [160, 170, 176, 184], correctAnswer: 176,
    hint1: "11 × 4 = 44.", hint2: "44 × 4 = 176!", explanation: "11 × 4 × 4 = 176 cubic centimetres."
  },
  {
    id: "Q6_010", type: "word_problem_vol", world: 5, difficulty: 3,
    length: 12, width: 5, height: 4, volume: 240, missingSlot: "volume", unit: "cm",
    characterName: "Wei Ming", containerName: "shipping container",
    questionText: "Wei Ming measures a shipping box 12 cm long, 5 cm wide, and 4 cm tall. Calculate volume.",
    visual: "picture", cubeColor: "#1e88e5", options: [220, 230, 240, 250], correctAnswer: 240,
    hint1: "12 × 5 = 60.", hint2: "60 × 4 = 240!", explanation: "12 × 5 × 4 = 240 cubic centimetres."
  },

  // --- Q7: word_problem_cmp (10 questions, World 6) ---
  {
    id: "Q7_001", type: "word_problem_cmp", world: 6, difficulty: 1,
    length: 3, width: 3, height: 3, volume: 27, missingSlot: "volume", unit: "cm",
    questionText: "Wei Ming's box is 3×3×3 (vol=27). Box B is 4×2×2 (vol=16). Whose box has larger volume?",
    visual: "picture", cubeColor: "#546e7a", options: ["Wei Ming", "Box B", "Both equal", "Cannot tell"], correctAnswer: "Wei Ming",
    hint1: "Compare 27 cubic units vs 16 cubic units.", hint2: "27 is greater than 16!", explanation: "Wei Ming's box (27) is larger than Box B (16)."
  },
  {
    id: "Q7_002", type: "word_problem_cmp", world: 6, difficulty: 1,
    length: 4, width: 4, height: 2, volume: 32, missingSlot: "volume", unit: "cm",
    questionText: "Box A is 5×3×2 (vol=30). Box B is 4×4×2 (vol=32). Which box has the larger volume?",
    visual: "picture", cubeColor: "#546e7a", options: ["Box A", "Box B", "Both equal", "Neither"], correctAnswer: "Box B",
    hint1: "30 vs 32.", hint2: "32 > 30!", explanation: "Box B (32) is larger than Box A (30)."
  },
  {
    id: "Q7_003", type: "word_problem_cmp", world: 6, difficulty: 2,
    length: 5, width: 3, height: 3, volume: 45, missingSlot: "volume", unit: "cm",
    questionText: "Container X is 6×2×3 (vol=36). Container Y is 5×3×3 (vol=45). Which container holds more?",
    visual: "picture", cubeColor: "#546e7a", options: ["Container X", "Container Y", "Both equal", "None"], correctAnswer: "Container Y",
    hint1: "36 vs 45.", hint2: "45 > 36!", explanation: "Container Y (45) holds more than Container X (36)."
  },
  {
    id: "Q7_004", type: "word_problem_cmp", world: 6, difficulty: 2,
    length: 4, width: 4, height: 4, volume: 64, missingSlot: "volume", unit: "cm",
    questionText: "Cube A is 4×4×4 (vol=64). Cuboid B is 8×4×2 (vol=64). Compare their volumes.",
    visual: "picture", cubeColor: "#546e7a", options: ["Cube A is larger", "Cuboid B is larger", "Both are equal", "Cannot compare"], correctAnswer: "Both are equal",
    hint1: "4×4×4 = 64. 8×4×2 = 64.", hint2: "64 = 64!", explanation: "Both solids have the exact same volume of 64 cubic units."
  },
  {
    id: "Q7_005", type: "word_problem_cmp", world: 6, difficulty: 2,
    length: 6, width: 4, height: 3, volume: 72, missingSlot: "volume", unit: "cm",
    questionText: "Wei Ming's chest is 6×4×3 (72 cm³). Chest B is 7×3×3 (63 cm³). Who has more space?",
    visual: "picture", cubeColor: "#546e7a", options: ["Wei Ming", "Chest B", "Equal", "Neither"], correctAnswer: "Wei Ming",
    hint1: "72 vs 63.", hint2: "72 > 63!", explanation: "Wei Ming's chest has 72 cm³, which is greater than 63 cm³."
  },
  {
    id: "Q7_006", type: "word_problem_cmp", world: 6, difficulty: 3,
    length: 5, width: 5, height: 4, volume: 100, missingSlot: "volume", unit: "cm",
    questionText: "Crate 1 is 10×4×2 (vol=80). Crate 2 is 5×5×4 (vol=100). Which crate holds more?",
    visual: "picture", cubeColor: "#546e7a", options: ["Crate 1", "Crate 2", "Both equal", "Cannot tell"], correctAnswer: "Crate 2",
    hint1: "80 vs 100.", hint2: "100 > 80!", explanation: "Crate 2 (100) is larger than Crate 1 (80)."
  },
  {
    id: "Q7_007", type: "word_problem_cmp", world: 6, difficulty: 3,
    length: 6, width: 5, height: 4, volume: 120, missingSlot: "volume", unit: "cm",
    questionText: "Block P is 6×5×4 (vol=120). Block Q is 8×3×5 (vol=120). Compare their volumes.",
    visual: "picture", cubeColor: "#546e7a", options: ["Block P larger", "Block Q larger", "Both are equal", "Unknown"], correctAnswer: "Both are equal",
    hint1: "6×5×4 = 120. 8×3×5 = 120.", hint2: "120 = 120!", explanation: "Both blocks have an identical volume of 120 cm³."
  },
  {
    id: "Q7_008", type: "word_problem_cmp", world: 6, difficulty: 3,
    length: 8, width: 4, height: 4, volume: 128, missingSlot: "volume", unit: "cm",
    questionText: "Package 1 is 8×4×4 (vol=128). Package 2 is 9×5×2 (vol=90). Which is larger?",
    visual: "picture", cubeColor: "#546e7a", options: ["Package 1", "Package 2", "Equal", "Neither"], correctAnswer: "Package 1",
    hint1: "128 vs 90.", hint2: "128 > 90!", explanation: "Package 1 (128 cm³) is larger than Package 2 (90 cm³)."
  },
  {
    id: "Q7_009", type: "word_problem_cmp", world: 6, difficulty: 3,
    length: 9, width: 4, height: 4, volume: 144, missingSlot: "volume", unit: "cm",
    questionText: "Tank A is 9×4×4 (vol=144). Tank B is 10×5×3 (vol=150). Which tank holds more water?",
    visual: "picture", cubeColor: "#546e7a", options: ["Tank A", "Tank B", "Equal", "Neither"], correctAnswer: "Tank B",
    hint1: "144 vs 150.", hint2: "150 > 144!", explanation: "Tank B (150 cm³) holds more water than Tank A (144 cm³)."
  },
  {
    id: "Q7_010", type: "word_problem_cmp", world: 6, difficulty: 3,
    length: 10, width: 5, height: 4, volume: 200, missingSlot: "volume", unit: "cm",
    questionText: "Vessel 1 is 10×5×4 (200 cm³). Vessel 2 is 8×6×4 (192 cm³). Which is larger?",
    visual: "picture", cubeColor: "#546e7a", options: ["Vessel 1", "Vessel 2", "Equal", "Unknown"], correctAnswer: "Vessel 1",
    hint1: "200 vs 192.", hint2: "200 > 192!", explanation: "Vessel 1 (200) is larger than Vessel 2 (192)."
  },

  // --- Q8: true_false_volume (10 questions, World 7) ---
  {
    id: "Q8_001", type: "true_false_volume", world: 7, difficulty: 1,
    length: 5, width: 2, height: 2, volume: 20, isTrue: false, missingSlot: "volume", unit: "cm",
    questionText: "\"A box that is 5 × 2 × 2 has a volume of 22 cubic units.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "False",
    hint1: "Calculate 5 × 2 × 2.", hint2: "5 × 2 = 10; 10 × 2 = 20, not 22!", explanation: "False! The volume is 20 cubic units."
  },
  {
    id: "Q8_002", type: "true_false_volume", world: 7, difficulty: 1,
    length: 4, width: 3, height: 2, volume: 24, isTrue: true, missingSlot: "volume", unit: "cm",
    questionText: "\"A box measuring 4 cm × 3 cm × 2 cm has a volume of 24 cm³.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "True",
    hint1: "Check 4 × 3 × 2.", hint2: "12 × 2 = 24!", explanation: "True! 4 × 3 × 2 = 24 cm³."
  },
  {
    id: "Q8_003", type: "true_false_volume", world: 7, difficulty: 1,
    length: 3, width: 3, height: 3, volume: 27, isTrue: true, missingSlot: "volume", unit: "cm",
    questionText: "\"A cube with side length 3 cm has a volume of 27 cm³.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "True",
    hint1: "Calculate 3 × 3 × 3.", hint2: "3 × 3 × 3 = 27!", explanation: "True! 3³ = 27 cm³."
  },
  {
    id: "Q8_004", type: "true_false_volume", world: 7, difficulty: 2,
    length: 6, width: 3, height: 2, volume: 36, isTrue: false, missingSlot: "volume", unit: "cm",
    questionText: "\"A rectangular prism 6 × 3 × 2 has a volume of 30 cubic units.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "False",
    hint1: "Check 6 × 3 × 2.", hint2: "18 × 2 = 36!", explanation: "False! The volume is 36, not 30."
  },
  {
    id: "Q8_005", type: "true_false_volume", world: 7, difficulty: 2,
    length: 5, width: 4, height: 2, volume: 40, isTrue: true, missingSlot: "volume", unit: "cm",
    questionText: "\"Base area of 20 unit squares × height of 2 layers equals volume 40.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "True",
    hint1: "Base × Height = Volume.", hint2: "20 × 2 = 40!", explanation: "True! Base area × height = 40."
  },
  {
    id: "Q8_006", type: "true_false_volume", world: 7, difficulty: 2,
    length: 4, width: 4, height: 3, volume: 48, isTrue: false, missingSlot: "volume", unit: "cm",
    questionText: "\"A box 4 × 4 × 3 has a volume of 44 cubic units.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "False",
    hint1: "4 × 4 × 3.", hint2: "16 × 3 = 48!", explanation: "False! The volume is 48."
  },
  {
    id: "Q8_007", type: "true_false_volume", world: 7, difficulty: 3,
    length: 7, width: 4, height: 2, volume: 56, isTrue: true, missingSlot: "volume", unit: "cm",
    questionText: "\"Volume of a solid 7 cm long, 4 cm wide, and 2 cm high is 56 cm³.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "True",
    hint1: "7 × 4 = 28.", hint2: "28 × 2 = 56!", explanation: "True! 7 × 4 × 2 = 56 cm³."
  },
  {
    id: "Q8_008", type: "true_false_volume", world: 7, difficulty: 3,
    length: 5, width: 5, height: 3, volume: 75, isTrue: false, missingSlot: "volume", unit: "cm",
    questionText: "\"A 5 × 5 × 3 box has a volume of 80 cm³.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "False",
    hint1: "5 × 5 × 3.", hint2: "25 × 3 = 75!", explanation: "False! The volume is 75 cm³."
  },
  {
    id: "Q8_009", type: "true_false_volume", world: 7, difficulty: 3,
    length: 8, width: 5, height: 2, volume: 80, isTrue: true, missingSlot: "volume", unit: "cm",
    questionText: "\"Doubling height of a 8 × 5 × 1 box (vol=40) makes the volume 80.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "True",
    hint1: "8 × 5 × 2.", hint2: "40 × 2 = 80!", explanation: "True! Doubling height doubles volume."
  },
  {
    id: "Q8_010", type: "true_false_volume", world: 7, difficulty: 3,
    length: 10, width: 4, height: 3, volume: 120, isTrue: false, missingSlot: "volume", unit: "cm",
    questionText: "\"A container 10 × 4 × 3 has a volume of 100 cubic units.\" True or False?",
    visual: "trueFalse", cubeColor: "#00acc1", options: ["True", "False"], correctAnswer: "False",
    hint1: "10 × 4 × 3.", hint2: "40 × 3 = 120!", explanation: "False! The correct volume is 120."
  },

  // --- Q9: spot_stack_mcq (10 questions, World 8) ---
  {
    id: "Q9_001", type: "spot_stack_mcq", world: 8, difficulty: 1,
    length: 3, width: 2, height: 2, volume: 12, missingSlot: "volume", unit: "cm",
    questionText: "Which stack description matches a total volume of 12 cubic units?",
    visual: "picture", cubeColor: "#d84315", options: ["3 × 2 × 2 stack", "4 × 3 × 2 stack", "5 × 2 × 2 stack", "2 × 2 × 2 stack"], correctAnswer: "3 × 2 × 2 stack",
    hint1: "3 × 2 × 2 = 12.", hint2: "Look for 12!", explanation: "3 × 2 × 2 = 12 cubic units."
  },
  {
    id: "Q9_002", type: "spot_stack_mcq", world: 8, difficulty: 1,
    length: 4, width: 2, height: 2, volume: 16, missingSlot: "volume", unit: "cm",
    questionText: "Which dimensions produce a volume of 16 cubic units?",
    visual: "picture", cubeColor: "#d84315", options: ["4 × 2 × 2", "3 × 3 × 2", "5 × 2 × 2", "4 × 3 × 1"], correctAnswer: "4 × 2 × 2",
    hint1: "4 × 2 = 8; 8 × 2 = 16.", hint2: "4 × 2 × 2!", explanation: "4 × 2 × 2 = 16."
  },
  {
    id: "Q9_003", type: "spot_stack_mcq", world: 8, difficulty: 1,
    length: 3, width: 3, height: 2, volume: 18, missingSlot: "volume", unit: "cm",
    questionText: "Which configuration yields a volume of 18 cubic units?",
    visual: "picture", cubeColor: "#d84315", options: ["3 × 3 × 2", "4 × 2 × 2", "5 × 2 × 2", "3 × 2 × 2"], correctAnswer: "3 × 3 × 2",
    hint1: "3 × 3 = 9.", hint2: "9 × 2 = 18!", explanation: "3 × 3 × 2 = 18."
  },
  {
    id: "Q9_004", type: "spot_stack_mcq", world: 8, difficulty: 2,
    length: 5, width: 2, height: 2, volume: 20, missingSlot: "volume", unit: "cm",
    questionText: "Identify the dimensions that equal a volume of 20.",
    visual: "picture", cubeColor: "#d84315", options: ["5 × 2 × 2", "4 × 3 × 2", "3 × 3 × 3", "6 × 2 × 2"], correctAnswer: "5 × 2 × 2",
    hint1: "5 × 2 = 10.", hint2: "10 × 2 = 20!", explanation: "5 × 2 × 2 = 20."
  },
  {
    id: "Q9_005", type: "spot_stack_mcq", world: 8, difficulty: 2,
    length: 4, width: 3, height: 2, volume: 24, missingSlot: "volume", unit: "cm",
    questionText: "Which prism dimension set equals 24 cubic units?",
    visual: "picture", cubeColor: "#d84315", options: ["4 × 3 × 2", "5 × 3 × 2", "4 × 4 × 2", "3 × 3 × 3"], correctAnswer: "4 × 3 × 2",
    hint1: "4 × 3 = 12.", hint2: "12 × 2 = 24!", explanation: "4 × 3 × 2 = 24."
  },
  {
    id: "Q9_006", type: "spot_stack_mcq", world: 8, difficulty: 2,
    length: 5, width: 3, height: 2, volume: 30, missingSlot: "volume", unit: "cm",
    questionText: "Which dimensions correspond to a volume of 30?",
    visual: "picture", cubeColor: "#d84315", options: ["5 × 3 × 2", "6 × 3 × 2", "4 × 4 × 2", "5 × 4 × 2"], correctAnswer: "5 × 3 × 2",
    hint1: "5 × 3 = 15.", hint2: "15 × 2 = 30!", explanation: "5 × 3 × 2 = 30."
  },
  {
    id: "Q9_007", type: "spot_stack_mcq", world: 8, difficulty: 3,
    length: 6, width: 3, height: 2, volume: 36, missingSlot: "volume", unit: "cm",
    questionText: "Which stack configuration gives a volume of 36?",
    visual: "picture", cubeColor: "#d84315", options: ["6 × 3 × 2", "5 × 4 × 2", "4 × 4 × 3", "7 × 3 × 2"], correctAnswer: "6 × 3 × 2",
    hint1: "6 × 3 = 18.", hint2: "18 × 2 = 36!", explanation: "6 × 3 × 2 = 36."
  },
  {
    id: "Q9_008", type: "spot_stack_mcq", world: 8, difficulty: 3,
    length: 5, width: 4, height: 2, volume: 40, missingSlot: "volume", unit: "cm",
    questionText: "Which dimensions give a total volume of 40?",
    visual: "picture", cubeColor: "#d84315", options: ["5 × 4 × 2", "6 × 4 × 2", "5 × 5 × 2", "4 × 4 × 3"], correctAnswer: "5 × 4 × 2",
    hint1: "5 × 4 = 20.", hint2: "20 × 2 = 40!", explanation: "5 × 4 × 2 = 40."
  },
  {
    id: "Q9_009", type: "spot_stack_mcq", world: 8, difficulty: 3,
    length: 6, width: 4, height: 2, volume: 48, missingSlot: "volume", unit: "cm",
    questionText: "Which configuration yields a volume of 48?",
    visual: "picture", cubeColor: "#d84315", options: ["6 × 4 × 2", "5 × 5 × 2", "6 × 3 × 3", "8 × 3 × 3"], correctAnswer: "6 × 4 × 2",
    hint1: "6 × 4 = 24.", hint2: "24 × 2 = 48!", explanation: "6 × 4 × 2 = 48."
  },
  {
    id: "Q9_010", type: "spot_stack_mcq", world: 8, difficulty: 3,
    length: 5, width: 4, height: 3, volume: 60, missingSlot: "volume", unit: "cm",
    questionText: "Which stack matches a volume of 60 cubic units?",
    visual: "picture", cubeColor: "#d84315", options: ["5 × 4 × 3", "6 × 4 × 3", "5 × 5 × 3", "8 × 4 × 2"], correctAnswer: "5 × 4 × 3",
    hint1: "5 × 4 = 20.", hint2: "20 × 3 = 60!", explanation: "5 × 4 × 3 = 60."
  },

  // --- Q10: layers_method (10 questions, World 9) ---
  {
    id: "Q10_001", type: "layers_method", world: 9, difficulty: 1,
    length: 4, width: 3, height: 2, volume: 24, missingSlot: "volume", unit: "cm",
    questionText: "A box has a base area of 12 unit squares and is 2 layers tall. What is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [14, 20, 24, 28], correctAnswer: 24,
    hint1: "Multiply base area by number of layers.", hint2: "12 × 2 = 24!", explanation: "Base area (12) × height (2) = 24 cubic units."
  },
  {
    id: "Q10_002", type: "layers_method", world: 9, difficulty: 1,
    length: 5, width: 3, height: 2, volume: 30, missingSlot: "volume", unit: "cm",
    questionText: "A cargo container has a base of 15 unit cubes and is 2 layers high. What is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [25, 30, 35, 40], correctAnswer: 30,
    hint1: "15 × 2.", hint2: "15 × 2 = 30!", explanation: "15 × 2 = 30 cubic units."
  },
  {
    id: "Q10_003", type: "layers_method", world: 9, difficulty: 2,
    length: 4, width: 3, height: 3, volume: 36, missingSlot: "volume", unit: "cm",
    questionText: "A box has a base of 12 unit cubes and is 3 layers tall. What is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [15, 24, 36, 39], correctAnswer: 36,
    hint1: "Multiply base area by height.", hint2: "12 × 3 = 36!", explanation: "Base area (12) × height (3) = 36 cubic units."
  },
  {
    id: "Q10_004", type: "layers_method", world: 9, difficulty: 2,
    length: 6, width: 4, height: 2, volume: 48, missingSlot: "volume", unit: "cm",
    questionText: "Base area is 24 cm² and height is 2 cm. What is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [40, 44, 48, 52], correctAnswer: 48,
    hint1: "24 × 2.", hint2: "24 × 2 = 48!", explanation: "24 × 2 = 48 cm³."
  },
  {
    id: "Q10_005", type: "layers_method", world: 9, difficulty: 2,
    length: 5, width: 4, height: 3, volume: 60, missingSlot: "volume", unit: "cm",
    questionText: "Each horizontal layer contains 20 cubes. If there are 3 layers, what is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [50, 55, 60, 65], correctAnswer: 60,
    hint1: "20 cubes per layer × 3 layers.", hint2: "20 × 3 = 60!", explanation: "20 × 3 = 60 cubic units."
  },
  {
    id: "Q10_006", type: "layers_method", world: 9, difficulty: 3,
    length: 8, width: 3, height: 3, volume: 72, missingSlot: "volume", unit: "cm",
    questionText: "Base area = 24 cubic units. Height = 3 layers. Find the volume.",
    visual: "equation", cubeColor: "#fbc02d", options: [64, 70, 72, 78], correctAnswer: 72,
    hint1: "24 × 3.", hint2: "24 × 3 = 72!", explanation: "24 × 3 = 72 cubic units."
  },
  {
    id: "Q10_007", type: "layers_method", world: 9, difficulty: 3,
    length: 7, width: 4, height: 3, volume: 84, missingSlot: "volume", unit: "cm",
    questionText: "Base area is 28 square units. Height is 3 units. What is the volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [76, 80, 84, 90], correctAnswer: 84,
    hint1: "28 × 3.", hint2: "28 × 3 = 84!", explanation: "28 × 3 = 84 cubic units."
  },
  {
    id: "Q10_008", type: "layers_method", world: 9, difficulty: 3,
    length: 10, width: 5, height: 2, volume: 100, missingSlot: "volume", unit: "cm",
    questionText: "Layer 1 has 50 cubes. There are 2 identical layers. What is the total volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [90, 95, 100, 110], correctAnswer: 100,
    hint1: "50 × 2.", hint2: "50 × 2 = 100!", explanation: "50 × 2 = 100 cubic units."
  },
  {
    id: "Q10_009", type: "layers_method", world: 9, difficulty: 3,
    length: 8, width: 5, height: 3, volume: 120, missingSlot: "volume", unit: "cm",
    questionText: "Base area = 40. Height = 3. What is the total volume?",
    visual: "equation", cubeColor: "#fbc02d", options: [110, 115, 120, 130], correctAnswer: 120,
    hint1: "40 × 3.", hint2: "40 × 3 = 120!", explanation: "40 × 3 = 120 cubic units."
  },
  {
    id: "Q10_010", type: "layers_method", world: 9, difficulty: 3,
    length: 12, width: 4, height: 3, volume: 144, missingSlot: "volume", unit: "cm",
    questionText: "Base area = 48. Height = 3 layers. Calculate volume.",
    visual: "equation", cubeColor: "#fbc02d", options: [136, 140, 144, 150], correctAnswer: 144,
    hint1: "48 × 3.", hint2: "48 × 3 = 144!", explanation: "48 × 3 = 144 cubic units."
  }
];
