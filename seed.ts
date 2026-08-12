import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { brand, categories, products } from './src/data/sushi.js'; // Note: you might need to adjust the import for Node depending on your tsconfig

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('XATO: VITE_SUPABASE_URL yoki VITE_SUPABASE_ANON_KEY .env faylida topilmadi!');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log('Ma\\'lumotlarni Supabase\\'ga yozish boshlandi...');

  // 1. Mahsulotlarni (products) bazaga yozish
  // (Ushbu qism ishlashi uchun siz Supabase'da 'products' degan jadval yaratgan bo'lishingiz kerak)
  /*
  const { data, error } = await supabase.from('products').insert(
    products.map(p => ({
      id: p.id,
      name: p.name,
      description: p.description || '',
      price: p.price,
      image_url: p.image,
      category_id: p.categoryId,
      qty: p.qty || ''
    }))
  );

  if (error) {
    console.error('Xatolik yuz berdi:', error);
  } else {
    console.log('Mahsulotlar muvaffaqiyatli saqlandi!', data);
  }
  */
  
  console.log('Seed skripti tugadi. Iltimos, kod ichidagi izohlarni o\\'qib, jadvalingiz tuzilishiga moslang.');
}

seed();
