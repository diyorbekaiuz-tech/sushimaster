// Menyu boshqaruvi — Supabase va localStorage bilan ishlaydi.
import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";
import { brand as baseBrand, categories as fallbackCategories, products as fallbackProducts, type Product } from "@/data/sushi";

export type AdminProduct = Product & { hidden?: boolean };
export type AdminCategory = { id: string; label: string; hidden?: boolean };
export type BrandInfo = typeof baseBrand;

export type MenuState = {
  brand: BrandInfo;
  categories: AdminCategory[];
  products: AdminProduct[];
};

const KEY = "sushi-master-menu-v1";

export const defaultState = (): MenuState => ({
  brand: { ...baseBrand },
  categories: fallbackCategories.map((c) => ({ id: c.id, label: c.label })),
  products: fallbackProducts.map((p) => ({ ...p })),
});

function merge(saved: Partial<MenuState> | null): MenuState {
  const base = defaultState();
  if (!saved) return base;
  return {
    brand: { ...base.brand, ...(saved.brand ?? {}) },
    categories: saved.categories?.length ? saved.categories : base.categories,
    products: saved.products?.length ? saved.products : base.products,
  };
}

export function loadMenu(): MenuState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(KEY);
    return merge(raw ? (JSON.parse(raw) as MenuState) : null);
  } catch {
    return defaultState();
  }
}

export function saveMenu(state: MenuState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent("menu-updated"));
}

export function resetMenu() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent("menu-updated"));
}

export function useMenu() {
  const [state, setState] = useState<MenuState>(() => loadMenu());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchFromSupabase() {
      try {
        const [catRes, prodRes, setRes] = await Promise.all([
          supabase.from('categories').select('*'),
          supabase.from('products').select('*'),
          supabase.from('settings').select('*').eq('id', 'brand').maybeSingle()
        ]);

        if (catRes.error) throw catRes.error;
        if (prodRes.error) throw prodRes.error;

        if (catRes.data && prodRes.data && mounted) {
          const fetchedCategories = catRes.data.map((c: any) => ({
            id: c.id,
            label: c.name,
            hidden: c.hidden ?? false
          }));
          const fetchedProducts = prodRes.data.map((p: any) => ({
            id: p.id,
            name: p.name,
            image: p.image,
            price: p.price,
            qty: p.qty,
            category: p.category_id,
            description: p.description,
            hidden: p.hidden ?? false
          }));

          let brandData = { ...baseBrand };
          if (setRes.data && setRes.data.data) {
            brandData = { ...brandData, ...setRes.data.data };
          }

          const newState = {
            brand: brandData,
            categories: fetchedCategories.length > 0 ? fetchedCategories : fallbackCategories.map((c) => ({ id: c.id, label: c.label })),
            products: fetchedProducts.length > 0 ? fetchedProducts : fallbackProducts.map((p) => ({ ...p })),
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

  const update = useCallback((next: MenuState) => {
    setState(next);
    saveMenu(next);
  }, []);

  return { state, update, loading };
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || `id-${Date.now()}`;

export async function syncToSupabase(state: MenuState) {
  try {
    const dbCategories = state.categories.map(c => ({ id: c.id, name: c.label, hidden: c.hidden || false }));
    const dbProducts = state.products.map(p => ({
      id: p.id,
      name: p.name,
      description: '',
      price: p.price,
      image: p.image,
      category_id: p.category,
      qty: p.qty || '',
      hidden: p.hidden || false
    }));

    // Find and delete removed products
    const { data: existingProds } = await supabase.from('products').select('id');
    const { data: existingCats } = await supabase.from('categories').select('id');
    
    const prodIdsToDelete = existingProds?.map(p => p.id).filter(id => !state.products.find(p => p.id === id)) || [];
    const catIdsToDelete = existingCats?.map(c => c.id).filter(id => !state.categories.find(c => c.id === id)) || [];

    if (prodIdsToDelete.length > 0) {
      const { error } = await supabase.from('products').delete().in('id', prodIdsToDelete);
      if (error) throw error;
    }
    
    if (dbCategories.length > 0) {
      const { error } = await supabase.from('categories').upsert(dbCategories);
      if (error) throw error;
    }
    
    if (dbProducts.length > 0) {
      const { error } = await supabase.from('products').upsert(dbProducts);
      if (error) throw error;
    }
    
    if (catIdsToDelete.length > 0) {
      const { error } = await supabase.from('categories').delete().in('id', catIdsToDelete);
      if (error) throw error;
    }

    const { error: setErr } = await supabase.from('settings').upsert([{ id: 'brand', data: state.brand }]);
    if (setErr) throw setErr;

    return true;
  } catch (error) {
    console.error("Saqlashda xatolik:", error);
    return false;
  }
}
