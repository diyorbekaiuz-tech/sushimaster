import { r as __toESM } from "../_runtime.mjs";
import { n as categories, r as products, t as brand } from "./sushi-kjF9fn-k.mjs";
import { r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menuStore-B4rMrMZV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var supabase = createClient("https://kjlzpmufmmiyvkpmdype.supabase.co", "sb_publishable_eiYSdsohiSLCQkQ7eoNEUw_EJhIOECc");
var KEY = "sushi-master-menu-v1";
var defaultState = () => ({
	brand: { ...brand },
	categories: categories.map((c) => ({
		id: c.id,
		label: c.label
	})),
	products: products.map((p) => ({ ...p }))
});
function merge(saved) {
	const base = defaultState();
	if (!saved) return base;
	return {
		brand: {
			...base.brand,
			...saved.brand ?? {}
		},
		categories: saved.categories?.length ? saved.categories : base.categories,
		products: saved.products?.length ? saved.products : base.products
	};
}
function loadMenu() {
	if (typeof window === "undefined") return defaultState();
	try {
		const raw = window.localStorage.getItem(KEY);
		return merge(raw ? JSON.parse(raw) : null);
	} catch {
		return defaultState();
	}
}
function saveMenu(state) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(KEY, JSON.stringify(state));
	window.dispatchEvent(new CustomEvent("menu-updated"));
}
function resetMenu() {
	if (typeof window === "undefined") return;
	window.localStorage.removeItem(KEY);
	window.dispatchEvent(new CustomEvent("menu-updated"));
}
function useMenu() {
	const [state, setState] = (0, import_react.useState)(() => loadMenu());
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let mounted = true;
		async function fetchFromSupabase() {
			try {
				const [catRes, prodRes] = await Promise.all([supabase.from("categories").select("*"), supabase.from("products").select("*")]);
				if (catRes.error) throw catRes.error;
				if (prodRes.error) throw prodRes.error;
				if (catRes.data && prodRes.data && catRes.data.length > 0 && mounted) {
					const fetchedCategories = catRes.data.map((c) => ({
						id: c.id,
						label: c.name
					}));
					const fetchedProducts = prodRes.data.map((p) => ({
						id: p.id,
						name: p.name,
						image: p.image,
						price: p.price,
						qty: p.qty,
						category: p.category_id,
						description: p.description
					}));
					const newState = {
						brand: { ...brand },
						categories: fetchedCategories,
						products: fetchedProducts
					};
					setState(newState);
					saveMenu(newState);
				}
			} catch (error) {
				console.error("Supabase yuklash xatosi:", error);
			} finally {
				if (mounted) setLoading(false);
			}
		}
		fetchFromSupabase();
		const sync = () => setState(loadMenu());
		window.addEventListener("menu-updated", sync);
		window.addEventListener("storage", sync);
		return () => {
			mounted = false;
			window.removeEventListener("menu-updated", sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return {
		state,
		update: (0, import_react.useCallback)((next) => {
			setState(next);
			saveMenu(next);
		}, []),
		loading
	};
}
//#endregion
export { useMenu as n, resetMenu as t };
