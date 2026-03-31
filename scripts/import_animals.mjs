import fs from 'fs';
import path from 'path';
import sqlite3 from 'sqlite3';

const IMG_DIR = path.join(process.cwd(), 'public', 'img', 'cercano-casa');
const DB_PATH = path.join(process.cwd(), 'database', 'rifugio.db');

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error connecting to DB:', err);
    process.exit(1);
  }
});

const dbRun = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(query, params, function (err) {
      if (err) reject(err);
      else resolve(this); // `this` contains lastID and changes
    });
  });
};

async function main() {
  try {
    const files = fs.readdirSync(IMG_DIR).filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i));
    
    const animalsMap = new Map();
    
    for (const file of files) {
      if (/^[0-9a-f]{8,}/i.test(file) || /^\d+\./.test(file) || /^\d+-/.test(file)) {
         console.log(`Skipping generic/hashed filename: ${file}`);
         continue; 
      }
      
      let namePart = file.split('-')[0].split('.')[0];
      const cleanName = namePart.charAt(0).toUpperCase() + namePart.slice(1).toLowerCase();
      const finalName = cleanName.replace(/\d+$/, '');
      
      const imagePath = `/img/cercano-casa/${file}`;

      if (!animalsMap.has(finalName)) {
        animalsMap.set(finalName, []);
      }
      animalsMap.get(finalName).push(imagePath);
    }
    
    console.log(`Found ${animalsMap.size} distinct animals to import.`);

    for (const [name, images] of animalsMap.entries()) {
      const coverImage = images[0];
      
      console.log(`Importing ${name}...`);
      
      try {
        const result = await dbRun(
          `INSERT INTO animals (name, species, breed, age, sex, status, size, cover_image) 
           VALUES (?, ?, NULL, NULL, NULL, ?, NULL, ?)`,
          [name, 'Cane', 'Adoptable', coverImage]
        );
        
        const animalId = result.lastID;
        
        for (let i = 0; i < images.length; i++) {
          await dbRun(
            `INSERT INTO media (animal_id, url) VALUES (?, ?)`,
            [animalId, images[i]]
          );
        }
      } catch (err) {
        console.error(`Failed to insert ${name}:`, err);
      }
    }
    
    console.log('✅ Import completed successfully.');
  } finally {
    db.close();
  }
}

main();
