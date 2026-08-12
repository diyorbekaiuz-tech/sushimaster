import { r as __toESM } from "../_runtime.mjs";
import { n as categories, r as products, t as brand } from "./sushi-B1nwqffb.mjs";
import { r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/menuStore-lB1EmToj.js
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
				const [catRes, prodRes, setRes] = await Promise.all([
					supabase.from("categories").select("*"),
					supabase.from("products").select("*"),
					supabase.from("settings").select("*").eq("id", "brand").maybeSingle()
				]);
				if (catRes.error) throw catRes.error;
				if (prodRes.error) throw prodRes.error;
				if (catRes.data && prodRes.data && mounted) {
					const fetchedCategories = catRes.data.map((c) => ({
						id: c.id,
						label: c.name,
						hidden: c.hidden ?? false
					}));
					const fetchedProducts = prodRes.data.map((p) => ({
						id: p.id,
						name: p.name,
						image: p.image,
						price: p.price,
						qty: p.qty,
						category: p.category_id,
						description: p.description,
						hidden: p.hidden ?? false
					}));
					let brandData = { ...brand };
					if (setRes.data && setRes.data.data) brandData = {
						...brandData,
						...setRes.data.data
					};
					const newState = {
						brand: brandData,
						categories: fetchedCategories.length > 0 ? fetchedCategories : categories.map((c) => ({
							id: c.id,
							label: c.label
						})),
						products: fetchedProducts.length > 0 ? fetchedProducts : products.map((p) => ({ ...p }))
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
async function syncToSupabase(state) {
	try {
		const dbCategories = state.categories.map((c) => ({
			id: c.id,
			name: c.label,
			hidden: c.hidden || false
		}));
		const dbProducts = state.products.map((p) => ({
			id: p.id,
			name: p.name,
			description: "",
			price: p.price,
			image: p.image,
			category_id: p.category,
			qty: p.qty || "",
			hidden: p.hidden || false
		}));
		const { data: existingProds } = await supabase.from("products").select("id");
		const { data: existingCats } = await supabase.from("categories").select("id");
		const prodIdsToDelete = existingProds?.map((p) => p.id).filter((id) => !state.products.find((p) => p.id === id)) || [];
		const catIdsToDelete = existingCats?.map((c) => c.id).filter((id) => !state.categories.find((c) => c.id === id)) || [];
		if (prodIdsToDelete.length > 0) {
			const { error } = await supabase.from("products").delete().in("id", prodIdsToDelete);
			if (error) throw error;
		}
		if (dbCategories.length > 0) {
			const { error } = await supabase.from("categories").upsert(dbCategories);
			if (error) throw error;
		}
		if (dbProducts.length > 0) {
			const { error } = await supabase.from("products").upsert(dbProducts);
			if (error) throw error;
		}
		if (catIdsToDelete.length > 0) {
			const { error } = await supabase.from("categories").delete().in("id", catIdsToDelete);
			if (error) throw error;
		}
		const { error: setErr } = await supabase.from("settings").upsert([{
			id: "brand",
			data: state.brand
		}]);
		if (setErr) throw setErr;
		return true;
	} catch (error) {
		console.error("Saqlashda xatolik:", error);
		return false;
	}
}
//#endregion
export { syncToSupabase as n, useMenu as r, resetMenu as t };
