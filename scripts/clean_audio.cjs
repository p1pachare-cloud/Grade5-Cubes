const fs = require('fs');
const path = require('path');
const { audioMap } = require('../src/utils/audioMap.js');

const audioDir = path.join(__dirname, '../public/assets/audio');
if (!fs.existsSync(audioDir)) {
  console.log('Audio directory does not exist.');
  process.exit(0);
}

const referencedFiles = new Set(Object.values(audioMap).map(p => path.basename(p)));
const files = fs.readdirSync(audioDir);

let deletedCount = 0;
files.forEach(file => {
  if (file.endsWith('.mp3') && !referencedFiles.has(file)) {
    console.log(`Deleting orphaned audio file: ${file}`);
    fs.unlinkSync(path.join(audioDir, file));
    deletedCount++;
  }
});

console.log(`Audio cleanup complete. Deleted ${deletedCount} orphaned file(s).`);
