// ============================================================
// Sushi Master — MENU MA'LUMOTLARI
// Nomlar va NARXLARNI shu yerda o'zgartiring (narxlar so'mda).
// Rasmlar public/sushi/ papkasidan yuklanadi.
// ============================================================

export const brand = {
  logo: "/sushi/logo.jpg",
  texture: "/sushi/texture.jpg",
  name: "Sushi Master",
  tagline: "🎎 - mazzali sushi har doim siz uchun 🍤🍱",
  address: "Termiz shahri (🛵 Yetkazib berish bor 📦)",
  phone: "+998 93 220 99 44",
  hours: "Har kuni: 10:15 dan 03:45 gacha",
  instagram: "https://instagram.com/sushi_master.n1",
  telegram: "https://t.me/+998932209944",
};

export type CategoryId = "setlar" | "rollar" | "sushi";

export type Product = {
  id: string;
  name: string;
  image: string;
  price: number;
  qty?: string; // dona soni / gramm
  category: CategoryId;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "setlar", label: "Setlar" },
  { id: "rollar", label: "Rollar" },
  { id: "sushi", label: "Sushi" },
];

export const products: Product[] = [
  // ---------- SETLAR ----------
  { id: "set-losos", name: "Losos Set", image: "/sushi/set-losos.jpg", qty: "32 dona", price: 265000, category: "setlar" },
  { id: "set-fudi", name: "Fudi Miks Set", image: "/sushi/set-fudi-miks.jpg", qty: "40 dona", price: 320000, category: "setlar" },
  { id: "set-firmenniy", name: "Firmenniy Set", image: "/sushi/set-firmenniy.jpg", qty: "48 dona", price: 385000, category: "setlar" },
  { id: "set-tempura", name: "Tempura Set", image: "/sushi/set-tempura.jpg", qty: "24 dona", price: 210000, category: "setlar" },
  { id: "set-zapech", name: "Zapechyonniy Set", image: "/sushi/set-zapechyonniy.jpg", qty: "24 dona", price: 215000, category: "setlar" },
  { id: "set-ugor", name: "Ugor Set", image: "/sushi/set-ugor.jpg", qty: "30 dona", price: 280000, category: "setlar" },
  { id: "set-assorti", name: "Assorti Set", image: "/sushi/set-assorti.jpg", qty: "64 dona", price: 480000, category: "setlar" },
  { id: "set-krevetka", name: "Krevetka Set", image: "/sushi/set-krevetka.jpg", qty: "30 dona", price: 275000, category: "setlar" },
  { id: "set-gurman", name: "Gurman Set", image: "/sushi/set-gurman.jpg", qty: "48 dona", price: 390000, category: "setlar" },
  { id: "set-layt", name: "Layt Set", image: "/sushi/set-layt.jpg", qty: "32 dona", price: 260000, category: "setlar" },
  { id: "set-vesna", name: "Set Vesna", image: "/sushi/set-vesna.jpg", qty: "32 dona", price: 255000, category: "setlar" },
  { id: "set-mini-miks", name: "Mini Miks Set", image: "/sushi/set-mini-miks.jpg", qty: "24 dona", price: 195000, category: "setlar" },
  { id: "set-morskoy", name: "Morskoy Set", image: "/sushi/r-morskoy-set.jpg", qty: "24 dona", price: 225000, category: "setlar" },
  { id: "set-klassika", name: "Klassika Set", image: "/sushi/r-klassika-set.jpg", qty: "30 dona", price: 250000, category: "setlar" },
  { id: "set-futo", name: "Futo Set", image: "/sushi/r-futo-set.jpg", qty: "24 dona", price: 205000, category: "setlar" },
  { id: "set-mini-3", name: "Mini Set №3", image: "/sushi/r-mini-set-3.jpg", qty: "18 dona", price: 155000, category: "setlar" },
  { id: "set-prazdnichniy", name: "Set Prazdnichniy", image: "/sushi/r-set-prazdnichniy.jpg", qty: "60 dona", price: 450000, category: "setlar" },
  { id: "set-fudi-duet", name: "Fudi Duet Set", image: "/sushi/r-fudi-duet-set.jpg", qty: "20 dona", price: 185000, category: "setlar" },
  { id: "set-mini-1", name: "Mini Set №1", image: "/sushi/r-mini-set-1.jpg", qty: "22 dona", price: 175000, category: "setlar" },
  { id: "set-mini-4", name: "Mini Set №4", image: "/sushi/r-mini-set-4.jpg", qty: "18 dona", price: 155000, category: "setlar" },
  { id: "set-mini-2", name: "Mini Set №2", image: "/sushi/r-mini-set-2.jpg", qty: "18 dona", price: 155000, category: "setlar" },

  // ---------- ROLLAR ----------
  { id: "r-tempura-ugor", name: "Tempura s ugryom", image: "/sushi/r-tempura-ugor.jpg", price: 55000, category: "rollar" },
  { id: "r-zapech-krevetka", name: "Zapechenniy s krevetkoy", image: "/sushi/r-zapech-krevetka.jpg", price: 52000, category: "rollar" },
  { id: "r-zapech-krab", name: "Zapechyonniy s krabom", image: "/sushi/r-zapech-krab.jpg", price: 48000, category: "rollar" },
  { id: "r-zapech-losos", name: "Zapechenniy s jarrenom lososem", image: "/sushi/r-zapech-losos.jpg", price: 54000, category: "rollar" },
  { id: "r-appal-losos", name: "Appalyonniy Losos", image: "/sushi/r-appalyonniy-losos.jpg", price: 56000, category: "rollar" },
  { id: "r-tidora-krevetka", name: "Tidora Krevetka", image: "/sushi/r-tidora-krevetka.jpg", price: 45000, category: "rollar" },
  { id: "r-zapech-kuritsa", name: "Zapechenniy s kuritsey", image: "/sushi/r-zapech-kuritsa.jpg", price: 46000, category: "rollar" },
  { id: "r-kalif-krevetka", name: "Kaliforniya Krevetka", image: "/sushi/r-kaliforniya-krevetka.jpg", price: 50000, category: "rollar" },
  { id: "r-kalif-losos", name: "Kaliforniya Losos", image: "/sushi/r-kaliforniya-losos.jpg", price: 52000, category: "rollar" },
  { id: "r-mango-losos", name: "Mango-Losos Roll", image: "/sushi/r-mango-losos.jpg", price: 54000, category: "rollar" },
  { id: "r-slabosol", name: "Roll slabosalyonniy losos", image: "/sushi/r-roll-slabosol.jpg", price: 53000, category: "rollar" },
  { id: "r-krev-krab", name: "Krevetka Krab Roll", image: "/sushi/r-krevetka-krab.jpg", price: 49000, category: "rollar" },
  { id: "r-tidori-ugor", name: "Tidori Ugor", image: "/sushi/r-tidori-ugor.jpg", price: 55000, category: "rollar" },
  { id: "r-kaliforniya", name: "Kaliforniya", image: "/sushi/r-kaliforniya.jpg", price: 45000, category: "rollar" },
  { id: "r-losos-krevetka", name: "Losos Krevetka", image: "/sushi/r-losos-krevetka.jpg", price: 52000, category: "rollar" },
  { id: "r-tempura-kopch", name: "Tempura s kapchyonim lososom", image: "/sushi/r-tempura-kopchlosos.jpg", price: 55000, category: "rollar" },
  { id: "r-fila-sir", name: "Fila s sirom", image: "/sushi/r-fila-sir.jpg", price: 47000, category: "rollar" },
  { id: "r-fila-mandarin", name: "Fila Mandarin", image: "/sushi/r-fila-mandarin.jpg", price: 49000, category: "rollar" },
  { id: "r-layt-krevetka", name: "Layt Krevetka", image: "/sushi/r-layt-krevetka.jpg", price: 46000, category: "rollar" },
  { id: "r-banzay", name: "Banzay Roll", image: "/sushi/r-banzay.jpg", price: 51000, category: "rollar" },
  { id: "r-filadelfiya", name: "Filadelfiya", image: "/sushi/r-filadelfiya.jpg", price: 58000, category: "rollar" },
  { id: "r-rol-losos", name: "Rol s lososem", image: "/sushi/r-rol-losos.jpg", price: 56000, category: "rollar" },
  { id: "r-fila-ugor", name: "Fila s ugryom", image: "/sushi/r-fila-ugor.jpg", price: 57000, category: "rollar" },
  { id: "r-kalif-kunjut", name: "Kaliforniya Kunjut", image: "/sushi/r-kaliforniya-kunjut.jpg", price: 46000, category: "rollar" },
  { id: "r-chiz-kamp", name: "Chiz s kampchyonim lososem", image: "/sushi/r-chiz-kamp-losos.jpg", price: 55000, category: "rollar" },
  { id: "r-zapech-kranch", name: "Zapechyonniy s kuritsoy kranch", image: "/sushi/r-zapech-kuritsa-kranch.jpg", price: 48000, category: "rollar" },
  { id: "r-opol-fila", name: "Opolyonnaya fila", image: "/sushi/r-opolyonnaya-fila.jpg", price: 54000, category: "rollar" },
  { id: "r-appal-mango", name: "Appalyonniy losos s krevetkoy mango", image: "/sushi/r-appal-losos-mango.jpg", price: 58000, category: "rollar" },
  { id: "r-fils-kopch", name: "Fils s kopchyonim lososem", image: "/sushi/r-fils-kopch-losos.jpg", price: 55000, category: "rollar" },
  { id: "r-kanada", name: "Kanada", image: "/sushi/r-kanada.jpg", price: 52000, category: "rollar" },
  { id: "r-zapech-kapch", name: "Zapechyonniy s kapchyonnim lososem kranch", image: "/sushi/r-zapech-kapch-kranch.jpg", price: 56000, category: "rollar" },
  { id: "r-layt-losos", name: "Layt Losos", image: "/sushi/r-layt-losos.jpg", price: 48000, category: "rollar" },
  { id: "r-roll-sira", name: "Roll Sira", image: "/sushi/r-roll-sira.jpg", qty: "247 gr", price: 47000, category: "rollar" },
  { id: "r-chiz-kurisey", name: "Chiz s kurisey", image: "/sushi/r-chiz-kurisey.jpg", qty: "287 gr", price: 50000, category: "rollar" },
  { id: "r-chiz-krev-mango", name: "Chiz s krevetkoy i mango", image: "/sushi/r-chiz-krevetka-mango.jpg", price: 54000, category: "rollar" },
  { id: "r-chiz-krev-losos", name: "Chiz s krevetkoy s lososem", image: "/sushi/r-chiz-krevetka-losos.jpg", price: 56000, category: "rollar" },
  { id: "r-chiz-ugor", name: "Chiz s ugryom", image: "/sushi/r-chiz-ugor.jpg", price: 57000, category: "rollar" },

  // ---------- SUSHI ----------
  { id: "sushi-set-4", name: "Sushi Set №4", image: "/sushi/r-sushi-set-4.jpg", qty: "4 dona", price: 65000, category: "sushi" },
  { id: "oppal-sushi-4", name: "Oppalyonniy sushi set 4", image: "/sushi/r-oppal-sushi-set-4.jpg", qty: "4 dona", price: 70000, category: "sushi" },
];
