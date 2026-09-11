import { say, ask, cheer, think, instruct } from './audio';

export function wonderNarration() {
  return [
    think("Wei Ming is packing a toy box shaped like a cube. Each side is four centimetres."),
    ask("How many tiny one centimetre cubes would it take to fill it up?"),
    say("Let us find out what volume really means!")
  ];
}

export function storyPanelNarration(panelIndex) {
  const scripts = [
    [say("Wei Ming and his classmate are building a model shipping crate for a school project.")],
    [say("The crate is three cubes long, two cubes wide, and two cubes tall.")],
    [say("Layer one has three times two, which is six cubes. There are two layers. Six plus six is twelve!")],
    [say("So the volume is twelve cubic units — that is how many tiny cubes fit inside!")],
    [say("Now Wei Ming checks a perfect cube box in Tokyo. Every side is three centimetres.")],
    [say("Three times three times three is twenty seven cubic centimetres!")]
  ];
  return scripts[panelIndex] || [say("Let us keep building with unit cubes!")];
}

export function stationInstructionNarration(station) {
  if (station === 0) {
    return [
      instruct("Drag the cubes to build a box that is three long, two wide, and two tall!"),
      ask("Make sure every layer is complete. Can you do it?")
    ];
  } else if (station === 1) {
    return [
      instruct("Look at these stacks. Which one has a volume of eighteen? Tap to choose!")
    ];
  } else {
    return [
      ask("Now fill in the missing number. Four times three times two equals what?")
    ];
  }
}

export function questionNarration(question) {
  if (!question) return [];
  return [ask(question.questionText || "Answer the question to continue.")];
}

export function hintNarration(hintText) {
  if (!hintText) return [];
  return [think(`Here is a hint: ${hintText}`)];
}

export function correctFeedbackNarration() {
  return [cheer("Excellent! Fantastic work! You solved it correctly!")];
}

export function incorrectFeedbackNarration() {
  return [think("Not quite! Give it another try or check the hint for help.")];
}

export function reflectNarration() {
  return [
    think("Wow, what an expedition today! Can you build a box of volume twenty four in your head?"),
    cheer("Congratulations! Expedition complete! You are a Cubes and Volume Champion!")
  ];
}

