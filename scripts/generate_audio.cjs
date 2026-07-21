const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const MODEL_ID = 'eleven_multilingual_v2';
const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';

const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

const phrases = [
  { name: 'audio_wonder_hook_0.mp3', text: "Sarah is packing a toy box shaped like a cube. Each side is four centimetres.", style: 'thinking' },
  { name: 'audio_wonder_hook_1.mp3', text: "How many tiny one centimetre cubes would it take to fill it up?", style: 'question' },
  { name: 'audio_wonder_hook_2.mp3', text: "Let us find out what volume really means!", style: 'encouragement' },

  { name: 'audio_story_panel1_0.mp3', text: "John and his friend Mike are building a model shipping crate for a school project.", style: 'statement' },
  { name: 'audio_story_panel2_0.mp3', text: "The crate is three cubes long, two cubes wide, and two cubes tall.", style: 'statement' },
  { name: 'audio_story_panel3_0.mp3', text: "Layer one has three times two, which is six cubes. There are two layers. Six plus six is twelve!", style: 'statement' },
  { name: 'audio_story_panel4_0.mp3', text: "So the volume is twelve cubic units — that is how many tiny cubes fit inside!", style: 'emphasis' },
  { name: 'audio_story_panel5_0.mp3', text: "Now Mike's cousin Yuki in Tokyo checks a perfect cube box. Every side is three centimetres.", style: 'statement' },
  { name: 'audio_story_panel6_0.mp3', text: "Three times three times three is twenty seven cubic centimetres!", style: 'emphasis' },

  { name: 'audio_station_a_instruction_0.mp3', text: "Drag the cubes to build a box that is three long, two wide, and two tall!", style: 'instruction' },
  { name: 'audio_station_a_instruction_1.mp3', text: "Make sure every layer is complete. Can you do it?", style: 'question' },
  { name: 'audio_station_b_instruction_0.mp3', text: "Look at these stacks. Which one has a volume of eighteen? Tap to choose!", style: 'instruction' },
  { name: 'audio_station_c_instruction_0.mp3', text: "Now fill in the missing number. Four times three times two equals what?", style: 'question' },

  { name: 'audio_correct_0.mp3', text: "Amazing! You stacked it perfectly! You are a volume superstar!", style: 'celebration' },
  { name: 'audio_incorrect_0.mp3', text: "Not quite! Let us check the layers again.", style: 'encouragement' },
  { name: 'audio_incorrect_1.mp3', text: "Watch me count the layers! Can you count with me?", style: 'thinking' },

  { name: 'audio_reflect_prompt_0.mp3', text: "Wow, what an expedition today! Can you build a box of volume twenty four in your head?", style: 'thinking' },
  { name: 'audio_lesson_complete_0.mp3', text: "Lesson complete! You are a Cubes and Volume Champion!", style: 'celebration' }
];

async function generate() {
  if (!API_KEY) {
    console.log('API_KEY missing — skipping offline generation.');
    return;
  }
  const audioDir = path.join(__dirname, '../public/assets/audio');
  if (!fs.existsSync(audioDir)) fs.mkdirSync(audioDir, { recursive: true });

  const audioMapEntries = {};

  for (let i = 0; i < phrases.length; i++) {
    const { name, text, style } = phrases[i];
    const filename = name;
    const filePath = path.join(audioDir, filename);
    const publicPath = `/assets/audio/${filename}`;

    audioMapEntries[text] = publicPath;

    if (fs.existsSync(filePath)) {
      console.log(`Skipping existing: ${filename}`);
      continue;
    }

    console.log(`[${i + 1}/${phrases.length}] Generating audio for: "${text}"`);
    const settings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'xi-api-key': API_KEY,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: settings
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Failed to generate ${filename}: ${response.status} ${response.statusText} - ${errorText}`);
        continue;
      }

      const arrayBuffer = await response.arrayBuffer();
      fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
      console.log(`Saved: ${filename} (${arrayBuffer.byteLength} bytes)`);
      await new Promise(resolve => setTimeout(resolve, 300));
    } catch (e) {
      console.error(`Error generating ${filename}:`, e.message);
    }
  }

  const mapCode = `// Auto-generated audio map linking exact narration text strings to static MP3 paths.
export const audioMap = ${JSON.stringify(audioMapEntries, null, 2)};

export default audioMap;
`;
  fs.writeFileSync(path.join(__dirname, '../src/utils/audioMap.js'), mapCode);
  console.log('Updated audioMap.js successfully.');
}

generate();
