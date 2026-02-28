const fs = require('fs');
const path = require('path');

const directoriesToClean = ['.next', 'node_modules/.cache'];

directoriesToClean.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath)) {
    fs.rmSync(dirPath, { recursive: true, force: true });
    console.log(`✅ Cleaned: ${dir}`);
  }
});

console.log('✨ Clean complete!');
