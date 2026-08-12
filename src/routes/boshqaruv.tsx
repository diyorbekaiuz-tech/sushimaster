import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Plus,
  Trash2,
  Eye,
  EyeOff,
  Save,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Lock,
} from "lucide-react";
import {
  useMenu,
  resetMenu,
  slugify,
  syncToSupabase,
  type AdminProduct,
  type MenuState,
} from "@/lib/menuStore";

export const Route = createFileRoute("/boshqaruv")({
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "Boshqaruv paneli — Sushi Master" },
      { name: "description", content: "Sushi Master menyusini boshqarish paneli: mahsulot, bo'lim va aloqa ma'lumotlari." },
      { property: "og:title", content: "Boshqaruv paneli — Sushi Master" },
      { property: "og:description", content: "Menyu mahsulotlari va restoran ma'lumotlarini tahrirlash." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const PASSWORD = "sushi2026";

const input =
  "w-full rounded-lg border border-border bg-input/60 px-3 py-2 text-sm outline-none focus:border-primary";
const label = "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground";
const btn =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors";

function AdminPage() {
  const { state, update } = useMenu();
  const [unlocked, setUnlocked] = useState(false);
  const [pass, setPass] = useState("");
  const [tab, setTab] = useState<"mahsulot" | "bolim" | "malumot">("mahsulot");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [confirmDel, setConfirmDel] = useState<AdminProduct | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const set = (patch: Partial<MenuState>) => update({ ...state, ...patch });

  const visibleProducts = useMemo(
    () =>
      state.products
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => filterCat === "all" || p.category === filterCat),
    [state.products, filterCat],
  );

  if (!unlocked) {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setUnlocked(pass === PASSWORD);
          }}
          className="w-full max-w-xs space-y-3 rounded-2xl border border-border bg-background/80 p-6"
        >
          <div className="flex items-center gap-2 text-lg font-extrabold">
            <Lock className="h-5 w-5 text-primary" /> Boshqaruv paneli
          </div>
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Parol"
            className={input}
          />
          <button className={`${btn} w-full justify-center bg-primary text-primary-foreground`}>
            Kirish
          </button>
        </form>
      </div>
    );
  }

  const updateProduct = (index: number, patch: Partial<AdminProduct>) => {
    const products = state.products.map((p, i) => (i === index ? { ...p, ...patch } : p));
    set({ products });
  };

  const moveProduct = (index: number, dir: -1 | 1) => {
    const products = [...state.products];
    const j = index + dir;
    if (j < 0 || j >= products.length) return;
    [products[index], products[j]] = [products[j], products[index]];
    set({ products });
  };

  const addProduct = () => {
    const cat = filterCat !== "all" ? filterCat : state.categories[0]?.id;
    if (!cat) return;
    set({
      products: [
        {
          id: `yangi-${Date.now()}`,
          name: "Yangi mahsulot",
          image: "",
          price: 0,
          qty: "",
          category: cat as AdminProduct["category"],
        },
        ...state.products,
      ],
    });
  };

  const deleteProduct = (p: AdminProduct) => {
    set({ products: state.products.filter((x) => x.id !== p.id) });
    setConfirmDel(null);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <header className="mb-5 flex flex-wrap items-center gap-2">
        <h1 className="text-xl font-extrabold">Boshqaruv paneli</h1>
        <a href="/" className={`${btn} ml-auto bg-secondary`}>
          Saytga qaytish
        </a>
        <button
          onClick={() => {
            if (confirm("Barcha o'zgarishlar bekor qilinib, dastlabki menyu qaytariladi?")) resetMenu();
          }}
          className={`${btn} bg-secondary text-muted-foreground`}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Tiklash
        </button>
      </header>

      <div className="mb-5 flex gap-2">
        {([
          ["mahsulot", "Mahsulotlar"],
          ["bolim", "Bo'limlar"],
          ["malumot", "Ma'lumotlar"],
        ] as const).map(([id, l]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`${btn} ${tab === id ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === "mahsulot" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="rounded-lg border border-border bg-input/60 px-3 py-2 text-sm"
            >
              <option value="all">Barcha bo'limlar</option>
              {state.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <button onClick={addProduct} className={`${btn} bg-primary text-primary-foreground`}>
              <Plus className="h-4 w-4" /> Mahsulot qo'shish
            </button>
            <span className="ml-auto text-xs text-muted-foreground">
              {visibleProducts.length} ta
            </span>
          </div>

          {visibleProducts.map(({ p, i }) => (
            <div
              key={p.id}
              className={`rounded-2xl border border-border bg-background/70 p-4 ${p.hidden ? "opacity-60" : ""}`}
            >
              <div className="flex gap-3">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
                  {p.image && (
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="grid flex-1 gap-2 sm:grid-cols-2">
                  <div>
                    <span className={label}>Nomi</span>
                    <input
                      className={input}
                      value={p.name}
                      onChange={(e) => updateProduct(i, { name: e.target.value })}
                    />
                  </div>
                  <div>
                    <span className={label}>Narxi (so'm)</span>
                    <input
                      className={input}
                      type="number"
                      value={p.price}
                      onChange={(e) => updateProduct(i, { price: Number(e.target.value) })}
                    />
                  </div>
                  <div>
                    <span className={label}>Miqdor (masalan: 24 dona)</span>
                    <input
                      className={input}
                      value={p.qty ?? ""}
                      onChange={(e) => updateProduct(i, { qty: e.target.value })}
                    />
                  </div>
                  <div>
                    <span className={label}>Bo'lim</span>
                    <select
                      className={input}
                      value={p.category}
                      onChange={(e) =>
                        updateProduct(i, { category: e.target.value as AdminProduct["category"] })
                      }
                    >
                      {state.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <span className={label}>Rasm havolasi (link)</span>
                    <input
                      className={input}
                      value={p.image}
                      placeholder="https://..."
                      onChange={(e) => updateProduct(i, { image: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => updateProduct(i, { hidden: !p.hidden })}
                  className={`${btn} ${p.hidden ? "bg-secondary" : "bg-secondary"}`}
                >
                  {p.hidden ? (
                    <>
                      <EyeOff className="h-4 w-4" /> Yashirilgan — yoqish
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" /> Ko'rinmoqda — vaqtincha yashirish
                    </>
                  )}
                </button>
                <button onClick={() => moveProduct(i, -1)} className={`${btn} bg-secondary`}>
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button onClick={() => moveProduct(i, 1)} className={`${btn} bg-secondary`}>
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setConfirmDel(p)}
                  className={`${btn} ml-auto bg-red-600/90 text-white`}
                >
                  <Trash2 className="h-4 w-4" /> O'chirish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "bolim" && (
        <div className="space-y-3">
          <button
            onClick={() =>
              set({
                categories: [
                  ...state.categories,
                  { id: `bolim-${Date.now()}`, label: "Yangi bo'lim" },
                ],
              })
            }
            className={`${btn} bg-primary text-primary-foreground`}
          >
            <Plus className="h-4 w-4" /> Bo'lim qo'shish
          </button>
          {state.categories.map((c, i) => (
            <div key={c.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-border p-3">
              <input
                className={`${input} max-w-xs flex-1`}
                value={c.label}
                onChange={(e) => {
                  const categories = state.categories.map((x, j) =>
                    j === i ? { ...x, label: e.target.value } : x,
                  );
                  set({ categories });
                }}
                onBlur={(e) => {
                  if (!e.target.value.trim()) return;
                }}
              />
              <button
                onClick={() => {
                  const categories = state.categories.map((x, j) =>
                    j === i ? { ...x, hidden: !x.hidden } : x,
                  );
                  set({ categories });
                }}
                className={`${btn} bg-secondary`}
              >
                {c.hidden ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {c.hidden ? "Yashirilgan" : "Ko'rinmoqda"}
              </button>
              <button
                onClick={() => {
                  const categories = [...state.categories];
                  const j = i - 1;
                  if (j < 0) return;
                  [categories[i], categories[j]] = [categories[j], categories[i]];
                  set({ categories });
                }}
                className={`${btn} bg-secondary`}
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                onClick={() => {
                  const categories = [...state.categories];
                  const j = i + 1;
                  if (j >= categories.length) return;
                  [categories[i], categories[j]] = [categories[j], categories[i]];
                  set({ categories });
                }}
                className={`${btn} bg-secondary`}
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <span className="text-xs text-muted-foreground">
                {state.products.filter((p) => p.category === c.id).length} ta mahsulot
              </span>
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            Bo'limni o'chirish o'rniga uni vaqtincha yashirish mumkin — mahsulotlar yo'qolmaydi.
          </p>
        </div>
      )}

      {tab === "malumot" && (
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ["name", "Restoran nomi"],
              ["tagline", "Shior"],
              ["address", "Manzil"],
              ["hours", "Ish vaqti"],
              ["phone", "Telefon raqam"],
              ["instagram", "Instagram havolasi"],
              ["telegram", "Telegram havolasi"],
            ] as const
          ).map(([key, l]) => (
            <div key={key}>
              <span className={label}>{l}</span>
              <input
                className={input}
                value={(state.brand as Record<string, string>)[key] ?? ""}
                onChange={(e) => set({ brand: { ...state.brand, [key]: e.target.value } })}
              />
            </div>
          ))}
          <p className="text-xs text-muted-foreground sm:col-span-2">
            Bo'sh qoldirilgan havola yoki raqam saytda umuman ko'rsatilmaydi (ikonkasi bilan birga).
          </p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
        <h3 className="font-bold text-lg">O'zgarishlarni tarmoqqa saqlash</h3>
        <p className="text-sm text-muted-foreground mb-2">
          Hozircha kiritgan o'zgarishlaringiz faqat sizga ko'rinadi. Ularni barcha mijozlarga ko'rsatish uchun "Serverga saqlash" tugmasini bosing.
        </p>
        <button
          onClick={async () => {
            setIsSaving(true);
            const success = await syncToSupabase(state);
            setIsSaving(false);
            if (success) {
              alert("Barcha o'zgarishlar tarmoqqa saqlandi va endi hammaga ko'rinadi!");
            } else {
              alert("Saqlashda xatolik yuz berdi!");
            }
          }}
          disabled={isSaving}
          className={`${btn} bg-primary text-primary-foreground px-6 py-3 text-sm shadow-lg ${isSaving ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'} transition-all`}
        >
          {isSaving ? "Saqlanmoqda..." : <><Save className="h-4 w-4" /> Serverga saqlash</>}
        </button>
      </div>

      {confirmDel && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-5">
            <h3 className="text-base font-extrabold">Mahsulot o'chirilsinmi?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              “{confirmDel.name}” butunlay o'chiriladi. Vaqtincha yashirish uchun “yashirish”
              tugmasidan foydalaning.
            </p>
            <div className="mt-4 flex gap-2">
              <button onClick={() => setConfirmDel(null)} className={`${btn} flex-1 justify-center bg-secondary`}>
                Bekor qilish
              </button>
              <button
                onClick={() => deleteProduct(confirmDel)}
                className={`${btn} flex-1 justify-center bg-red-600 text-white`}
              >
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

void slugify;
