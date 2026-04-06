import fs from 'fs';
import path from 'path';

const dirs = ['frontend/src', 'backend/controllers'];
const extensions = ['.js', '.jsx'];

const replacements = [
  { regex: /book\.name/g, replacement: 'book.title' },
  { regex: /item\.name/g, replacement: 'item.title' },
  { regex: /book\.image/g, replacement: 'book.bookCoverImage' },
  { regex: /item\.image/g, replacement: 'item.bookCoverImage' },
  { regex: /name: book\.title/g, replacement: 'title: book.title' }, // if any
  { regex: /image: book\.bookCoverImage/g, replacement: 'bookCoverImage: book.bookCoverImage' },
  { regex: /Item Name/g, replacement: 'Book Title' },
];

function processContent(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processContent(fullPath);
    } else if (extensions.includes(path.extname(fullPath))) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let newContent = content;
      for (const replace of replacements) {
        newContent = newContent.replace(replace.regex, replace.replacement);
      }
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Updated content: ${fullPath}`);
      }
    }
  }
}

for (const dir of dirs) {
  const fullDirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(fullDirPath)) {
    processContent(fullDirPath);
  }
}

console.log('Transformation 2 complete!');
