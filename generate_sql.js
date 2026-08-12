import fs from 'fs';
import { categories, products } from './src/data/sushi.js';

let sql = '';
sql += 'CREATE TABLE IF NOT EXISTS categories ( id TEXT PRIMARY KEY, name TEXT NOT NULL );\n';
sql += 'CREATE TABLE IF NOT EXISTS products ( id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT, price INTEGER NOT NULL, image TEXT, category_id TEXT REFERENCES categories(id), qty TEXT );\n\n';

for (const c of categories) {
  sql += `INSERT INTO categories (id, name) VALUES ('${c.id}', '${c.label.replace(/'/g, "''")}');\n`;
}
sql += '\n';

for (const p of products) {
  const desc = '';
  const qty = p.qty ? p.qty.replace(/'/g, "''") : '';
  sql += `INSERT INTO products (id, name, description, price, image, category_id, qty) VALUES ('${p.id}', '${p.name.replace(/'/g, "''")}', '${desc}', ${p.price}, '${p.image}', '${p.category}', '${qty}');\n`;
}

fs.writeFileSync('supabase_setup.sql', sql);
console.log('SQL generated!');
