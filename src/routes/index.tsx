import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  X,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Send,
  Eye,
  ArrowLeft,
} from "lucide-react";
import { brand as baseBrand, type Product } from "@/data/sushi";
import { useMenu } from "@/lib/menuStore";

type CategoryId = string;

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Sushi Master — Sushi va rollar menyusi" },
      {
        name: "description",
        content:
          "Sushi Master menyusi: setlar, rollar va sushi. Yangi mahsulotlardan tayyorlangan sushi, tez yetkazib berish.",
      },
      { property: "og:title", content: "Sushi Master — Sushi va rollar menyusi" },
      {
        property: "og:description",
        content: "Setlar, rollar va sushi. Menyuni ko'ring va buyurtma bering.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: baseBrand.logo }],
  }),
});

const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009");

function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [swipeY, setSwipeY] = useState(0);
  const startYRef = useRef(0);
  const isSwipingRef = useRef(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const onTouchStart = (e: React.TouchEvent) => {
    startYRef.current = e.touches[0].clientY;
    isSwipingRef.current = true;
    setSwipeY(0);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isSwipingRef.current) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) setSwipeY(delta);
  };

  const onTouchEnd = () => {
    if (!isSwipingRef.current) return;
    isSwipingRef.current = false;
    if (swipeY > 80) {
      onClose();
    } else {
      setSwipeY(0);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      {/* Mobile full-screen layout */}
      <div
        className="relative flex h-full w-full flex-col bg-black sm:hidden"
        style={{ transform: `translateY(${swipeY}px)` }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Top bar: back + close */}
        <div
          className="flex items-center justify-between px-4 py-3"
          onClick={onClose}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-white/20"
            aria-label="Orqaga"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="grid h-11 w-11 place-items-center rounded-full bg-red-600 text-white shadow-lg transition-colors hover:bg-red-500"
            aria-label="Yopish"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Tappable image area (above / below the image closes the modal) */}
        <div
          className="flex flex-1 items-center justify-center px-4 pb-4"
          onClick={onClose}
        >
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[62vh] w-auto rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>

        {/* Info panel — not tappable */}
        <div
          className="shrink-0 border-t border-border bg-background/95 p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-center text-xl font-extrabold leading-tight text-foreground">
            {product.name}
          </h3>
          {product.qty && (
            <p className="text-center text-sm font-medium text-muted-foreground">
              {product.qty}
            </p>
          )}
          <span className="mt-2 block text-center text-2xl font-black text-primary">
            {fmt(product.price)} so'm
          </span>
        </div>
      </div>

      {/* Desktop card layout */}
      <div
        className="relative hidden h-auto w-full max-w-md flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl sm:flex"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Yopish"
          className="absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center rounded-full bg-red-600 text-white shadow-lg transition-colors hover:bg-red-500"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-4 sm:aspect-[4/3] sm:p-0">
          <div className="relative w-full max-w-sm sm:max-w-none">
            <img
              src={product.image}
              alt={product.name}
              className="mx-auto max-h-[60vh] w-auto rounded-2xl object-contain sm:max-h-[55vh] sm:rounded-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border bg-background p-5 sm:rounded-b-3xl sm:p-6">
          <h3 className="text-center text-xl font-extrabold leading-tight sm:text-2xl">
            {product.name}
          </h3>
          {product.qty && (
            <p className="text-center text-sm font-medium text-muted-foreground">
              {product.qty}
            </p>
          )}
          <span className="text-center text-2xl font-black text-primary sm:text-3xl">
            {fmt(product.price)} so'm
          </span>
        </div>
      </div>
    </div>
  );
}


function ProductCard({
  p,
  priority,
  onClick,
}: {
  p: Product;
  priority?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="card-soft group flex flex-col overflow-hidden rounded-2xl text-left transition-transform hover:scale-[1.02] active:scale-95"
    >
      <div className="relative aspect-square overflow-hidden bg-black/40">
        <img
          src={p.image}
          alt={p.name}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm font-bold leading-tight">{p.name}</h3>
          {p.qty && <p className="mt-0.5 text-[11px] text-muted-foreground">{p.qty}</p>}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="whitespace-nowrap text-[13px] font-extrabold text-primary">
            {fmt(p.price)} so'm
          </span>
        </div>
      </div>
    </button>
  );
}

function HomePage() {
  const { state } = useMenu();
  const brand = state.brand;
  const categories = useMemo(
    () => state.categories.filter((c) => !c.hidden),
    [state.categories],
  );
  const products = useMemo(
    () => state.products.filter((p) => !p.hidden),
    [state.products],
  );
  const [active, setActive] = useState<CategoryId>(categories[0]?.id ?? "");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Product | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<CategoryId, HTMLElement | null>>({} as Record<CategoryId, HTMLElement | null>);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const isManualScrollRef = useRef(false);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products.filter((p) => !term || p.name.toLowerCase().includes(term));
  }, [q, products]);

  const groups = useMemo(
    () =>
      categories
        .map((c) => ({ ...c, items: filtered.filter((p) => p.category === c.id) }))
        .filter((g) => g.items.length > 0),
    [filtered, categories],
  );

  const getNavHeight = () => {
    const header = headerRef.current;
    const filters = filtersRef.current;
    if (!header || !filters) return 112;
    return header.offsetHeight + filters.offsetHeight + 8;
  };

  // Keep CSS scroll-padding-top in sync with actual sticky navbar height
  useEffect(() => {
    const update = () => {
      document.documentElement.style.setProperty("--scroll-padding-top", `${getNavHeight()}px`);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Scroll spy: highlight section currently in view
  useEffect(() => {
    if (groups.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute("data-category") as CategoryId);
          }
        });
      },
      { rootMargin: "-20% 0px -35% 0px", threshold: 0 },
    );
    observerRef.current = observer;
    groups.forEach((g) => {
      const el = sectionRefs.current[g.id];
      if (el) observer.observe(el);
    });
    return () => {
      observer.disconnect();
      observerRef.current = null;
    };
  }, [groups]);

  const scrollToSection = (id: CategoryId) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    setActive(id);
    isManualScrollRef.current = true;
    const navHeight = getNavHeight();
    const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: "smooth" });
    window.setTimeout(() => {
      isManualScrollRef.current = false;
    }, 650);
  };

  return (
    <div className="relative min-h-screen">
      <div className="slate-bg" style={{ backgroundImage: `url(${brand.texture})` }} />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(229,62,62,0.16),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(72,187,120,0.12),transparent_45%)]" />

      {/* Sticky navbar */}
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
          <img src={brand.logo} alt="Sushi Master" className="h-9 w-auto shrink-0 rounded-md sm:h-11" />
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <a href="#menu" className="hidden rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground sm:block">
              Menyu
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 text-center sm:pt-14">
        <img
          src={brand.logo}
          alt="Sushi Master logotipi"
          className="mx-auto w-[min(80vw,420px)] rounded-2xl"
        />
        <h1 className="mt-5 text-5xl font-extrabold text-primary sm:text-7xl">
          Menu
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
          {brand.tagline}
        </p>
      </section>

      {/* Filters + search */}
      <div ref={filtersRef} id="menu" className="sticky top-[57px] z-30 border-y border-border bg-background/90 backdrop-blur-md sm:top-[65px]">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-2.5">
          <div className="flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => scrollToSection(c.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 sm:text-base ${
                  active === c.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Qidirish..."
              className="w-full rounded-full border border-border bg-input/60 py-2 pl-9 pr-9 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
            />
            {q && (
              <button
                onClick={() => setQ("")}
                aria-label="Tozalash"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {groups.length === 0 && (
          <p className="py-16 text-center text-sm text-muted-foreground">Natija topilmadi</p>
        )}
        {groups.map((g, gi) => (
          <section
            key={g.id}
            ref={(el) => { sectionRefs.current[g.id] = el; }}
            data-category={g.id}
            className="mb-10"
          >
            <h2 className="mb-3 flex items-center gap-3 text-xl font-extrabold sm:text-2xl">
              {g.label}
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-semibold text-muted-foreground">{g.items.length} ta</span>
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {g.items.map((p, i) => (
                <ProductCard key={p.id} p={p} priority={gi === 0 && i < 4} onClick={() => setSelected(p)} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}

      {/* Footer */}
      <footer className="border-t border-border bg-background/80">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          <div>
            <img src={brand.logo} alt="" className="h-10 w-auto rounded-md" />
            <p className="mt-3 text-xs text-muted-foreground">{brand.tagline}</p>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {brand.address && (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {brand.address}
              </li>
            )}
            {brand.hours && (
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-primary" /> {brand.hours}
              </li>
            )}
            {brand.phone && (
              <li>
                <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-foreground">
                  <Phone className="h-4 w-4 shrink-0 text-primary" /> {brand.phone}
                </a>
              </li>
            )}
          </ul>
          <div className="flex items-start gap-3">
            {brand.instagram && (
              <a href={brand.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-full bg-secondary p-3 hover:bg-primary hover:text-primary-foreground">
                <Instagram className="h-5 w-5" />
              </a>
            )}
            {brand.telegram && (
              <a href={brand.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="rounded-full bg-secondary p-3 hover:bg-primary hover:text-primary-foreground">
                <Send className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>
        <p className="pb-6 text-center text-[11px] text-muted-foreground">
          © {new Date().getFullYear()} Sushi Master
        </p>
      </footer>
    </div>
  );
}
