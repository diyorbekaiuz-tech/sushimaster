-- 1. 'categories' jadvaliga 'hidden' ustunini qo'shish
ALTER TABLE categories ADD COLUMN IF NOT EXISTS hidden BOOLEAN DEFAULT FALSE;

-- 2. 'products' jadvaliga 'hidden' ustunini qo'shish
ALTER TABLE products ADD COLUMN IF NOT EXISTS hidden BOOLEAN DEFAULT FALSE;

-- 3. 'settings' jadvalini yaratish
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY,
  data JSONB NOT NULL
);
