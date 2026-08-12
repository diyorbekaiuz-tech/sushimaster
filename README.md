# 🍣 Sushi Master — Web Ilova

Sushi va rollar yetkazib berish hamda boshqarish uchun zamonaviy veb-ilova.

## 🚀 Texnologiyalar

- **Framework**: [React 19](https://react.dev/) + [TanStack Start](https://tanstack.com/start)
- **Routing**: [TanStack Router](https://tanstack.com/router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + [Radix UI](https://www.radix-ui.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query) & Local Store
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Loyiha tuzilishi

```text
├── public/
│   └── sushi/           # Mahsulotlar va logotip rasmlari (.jpg)
├── src/
│   ├── components/      # UI va sahifa komponentlari
│   ├── data/
│   │   └── sushi.ts     # Menyu va brend ma'lumotlari (narxlar, taomlar)
│   ├── hooks/           # Maxsus React hooklar
│   ├── lib/             # Savatcha, do'kon va yordamchi modullar
│   ├── routes/          # TanStack marshrutlari (Routes)
│   └── styles.css       # Asosiy uslublar
├── vite.config.ts       # Standart Vite konfiguratsiyasi
└── package.json
```

---

## 🛠 Ishga tushirish (Local Development)

1. Bog'liqliklarni o'rnatish:
   ```bash
   npm install
   ```

2. Loyihani dev rejimida ishga tushirish:
   ```bash
   npm run dev
   ```

3. Production build qilish:
   ```bash
   npm run build
   ```
