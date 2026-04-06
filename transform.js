import fs from 'fs';
import path from 'path';

const dirs = ['backend', 'frontend/src', 'frontend/public'];
const extensions = ['.js', '.jsx', '.json', '.html', '.css', '.md'];

const replacements = [
  { regex: /Product/g, replacement: 'Book' },
  { regex: /product/g, replacement: 'book' },
  { regex: /PRODUCTS/g, replacement: 'BOOKS' },
  { regex: /Brand/g, replacement: 'Author' },
  { regex: /brand/g, replacement: 'author' },
  { regex: /Category/g, replacement: 'Genre' },
  { regex: /category/g, replacement: 'genre' },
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
      
      // We will also change `description` to `bookSummary`, but `description` is used in SEO Helmet elements.
      // So let's just do an exact match `bookSummary` replacement on the model and seed data manually.
      
      // UI visual changes
      newContent = newContent.replace(/>Cart</g, '>Reading Cart<');
      newContent = newContent.replace(/>Shop</g, '>Bookstore<');

      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log(`Updated content: ${fullPath}`);
      }
    }
  }
}

function processRenames(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      processRenames(fullPath);
    }
    
    if (file.includes('product') || file.includes('Product')) {
      const newName = file.replace(/product/g, 'book').replace(/Product/g, 'Book');
      const newPath = path.join(dir, newName);
      fs.renameSync(fullPath, newPath);
      console.log(`Renamed: ${fullPath} -> ${newPath}`);
    }
  }
}

for (const dir of dirs) {
  const fullDirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(fullDirPath)) {
    processContent(fullDirPath);
    processRenames(fullDirPath);
  }
}

console.log('Transformation complete!');
