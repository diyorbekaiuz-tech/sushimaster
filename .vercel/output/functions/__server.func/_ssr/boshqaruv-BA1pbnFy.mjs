import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { n as syncToSupabase, r as useMenu, t as resetMenu } from "./menuStore-lB1EmToj.mjs";
import { _ as ArrowDown, a as Save, f as Eye, h as ArrowUp, n as Trash2, o as RotateCcw, p as EyeOff, s as Plus, u as Lock } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/boshqaruv-BA1pbnFy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PASSWORD = "sushi2026";
var input = "w-full rounded-lg border border-border bg-input/60 px-3 py-2 text-sm outline-none focus:border-primary";
var label = "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground";
var btn = "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors";
function AdminPage() {
	const { state, update } = useMenu();
	const [unlocked, setUnlocked] = (0, import_react.useState)(false);
	const [pass, setPass] = (0, import_react.useState)("");
	const [tab, setTab] = (0, import_react.useState)("mahsulot");
	const [filterCat, setFilterCat] = (0, import_react.useState)("all");
	const [confirmDel, setConfirmDel] = (0, import_react.useState)(null);
	const [isSaving, setIsSaving] = (0, import_react.useState)(false);
	const set = (patch) => update({
		...state,
		...patch
	});
	const visibleProducts = (0, import_react.useMemo)(() => state.products.map((p, i) => ({
		p,
		i
	})).filter(({ p }) => filterCat === "all" || p.category === filterCat), [state.products, filterCat]);
	if (!unlocked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => {
				e.preventDefault();
				setUnlocked(pass === PASSWORD);
			},
			className: "w-full max-w-xs space-y-3 rounded-2xl border border-border bg-background/80 p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-lg font-extrabold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5 text-primary" }), " Boshqaruv paneli"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "password",
					value: pass,
					onChange: (e) => setPass(e.target.value),
					placeholder: "Parol",
					className: input
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: `${btn} w-full justify-center bg-primary text-primary-foreground`,
					children: "Kirish"
				})
			]
		})
	});
	const updateProduct = (index, patch) => {
		const products = state.products.map((p, i) => i === index ? {
			...p,
			...patch
		} : p);
		set({ products });
	};
	const moveProduct = (index, dir) => {
		const products = [...state.products];
		const j = index + dir;
		if (j < 0 || j >= products.length) return;
		[products[index], products[j]] = [products[j], products[index]];
		set({ products });
	};
	const addProduct = () => {
		const cat = filterCat !== "all" ? filterCat : state.categories[0]?.id;
		if (!cat) return;
		set({ products: [{
			id: `yangi-${Date.now()}`,
			name: "Yangi mahsulot",
			image: "",
			price: 0,
			qty: "",
			category: cat
		}, ...state.products] });
	};
	const deleteProduct = (p) => {
		set({ products: state.products.filter((x) => x.id !== p.id) });
		setConfirmDel(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-4 py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5 flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-xl font-extrabold",
						children: "Boshqaruv paneli"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: `${btn} ml-auto bg-secondary`,
						children: "Saytga qaytish"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => {
							if (confirm("Barcha o'zgarishlar bekor qilinib, dastlabki menyu qaytariladi?")) resetMenu();
						},
						className: `${btn} bg-secondary text-muted-foreground`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), " Tiklash"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 flex gap-2",
				children: [
					["mahsulot", "Mahsulotlar"],
					["bolim", "Bo'limlar"],
					["malumot", "Ma'lumotlar"]
				].map(([id, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setTab(id),
					className: `${btn} ${tab === id ? "bg-primary text-primary-foreground" : "bg-secondary"}`,
					children: l
				}, id))
			}),
			tab === "mahsulot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: filterCat,
							onChange: (e) => setFilterCat(e.target.value),
							className: "rounded-lg border border-border bg-input/60 px-3 py-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "Barcha bo'limlar"
							}), state.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.id,
								children: c.label
							}, c.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: addProduct,
							className: `${btn} bg-primary text-primary-foreground`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Mahsulot qo'shish"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ml-auto text-xs text-muted-foreground",
							children: [visibleProducts.length, " ta"]
						})
					]
				}), visibleProducts.map(({ p, i }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border border-border bg-background/70 p-4 ${p.hidden ? "opacity-60" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary",
							children: p.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.image,
								alt: p.name,
								className: "h-full w-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid flex-1 gap-2 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: label,
									children: "Nomi"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									value: p.name,
									onChange: (e) => updateProduct(i, { name: e.target.value })
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: label,
									children: "Narxi (so'm)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									type: "number",
									value: p.price,
									onChange: (e) => updateProduct(i, { price: Number(e.target.value) })
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: label,
									children: "Miqdor (masalan: 24 dona)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: input,
									value: p.qty ?? "",
									onChange: (e) => updateProduct(i, { qty: e.target.value })
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: label,
									children: "Bo'lim"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: input,
									value: p.category,
									onChange: (e) => updateProduct(i, { category: e.target.value }),
									children: state.categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: c.id,
										children: c.label
									}, c.id))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: label,
										children: "Rasm havolasi (link)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										className: input,
										value: p.image,
										placeholder: "https://...",
										onChange: (e) => updateProduct(i, { image: e.target.value })
									})]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => updateProduct(i, { hidden: !p.hidden }),
								className: `${btn} ${p.hidden ? "bg-secondary" : "bg-secondary"}`,
								children: p.hidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }), " Yashirilgan — yoqish"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), " Ko'rinmoqda — vaqtincha yashirish"] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => moveProduct(i, -1),
								className: `${btn} bg-secondary`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => moveProduct(i, 1),
								className: `${btn} bg-secondary`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setConfirmDel(p),
								className: `${btn} ml-auto bg-red-600/90 text-white`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " O'chirish"]
							})
						]
					})]
				}, p.id))]
			}),
			tab === "bolim" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => set({ categories: [...state.categories, {
							id: `bolim-${Date.now()}`,
							label: "Yangi bo'lim"
						}] }),
						className: `${btn} bg-primary text-primary-foreground`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " Bo'lim qo'shish"]
					}),
					state.categories.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 rounded-xl border border-border p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: `${input} max-w-xs flex-1`,
								value: c.label,
								onChange: (e) => {
									const categories = state.categories.map((x, j) => j === i ? {
										...x,
										label: e.target.value
									} : x);
									set({ categories });
								},
								onBlur: (e) => {
									if (!e.target.value.trim()) return;
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									const categories = state.categories.map((x, j) => j === i ? {
										...x,
										hidden: !x.hidden
									} : x);
									set({ categories });
								},
								className: `${btn} bg-secondary`,
								children: [c.hidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }), c.hidden ? "Yashirilgan" : "Ko'rinmoqda"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									const categories = [...state.categories];
									const j = i - 1;
									if (j < 0) return;
									[categories[i], categories[j]] = [categories[j], categories[i]];
									set({ categories });
								},
								className: `${btn} bg-secondary`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									const categories = [...state.categories];
									const j = i + 1;
									if (j >= categories.length) return;
									[categories[i], categories[j]] = [categories[j], categories[i]];
									set({ categories });
								},
								className: `${btn} bg-secondary`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: [state.products.filter((p) => p.category === c.id).length, " ta mahsulot"]
							})
						]
					}, c.id)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Bo'limni o'chirish o'rniga uni vaqtincha yashirish mumkin — mahsulotlar yo'qolmaydi."
					})
				]
			}),
			tab === "malumot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [[
					["name", "Restoran nomi"],
					["tagline", "Shior"],
					["address", "Manzil"],
					["hours", "Ish vaqti"],
					["phone", "Telefon raqam"],
					["instagram", "Instagram havolasi"],
					["telegram", "Telegram havolasi"]
				].map(([key, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: label,
					children: l
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: input,
					value: state.brand[key] ?? "",
					onChange: (e) => set({ brand: {
						...state.brand,
						[key]: e.target.value
					} })
				})] }, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground sm:col-span-2",
					children: "Bo'sh qoldirilgan havola yoki raqam saytda umuman ko'rsatilmaydi (ikonkasi bilan birga)."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold text-lg",
						children: "O'zgarishlarni tarmoqqa saqlash"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground mb-2",
						children: "Hozircha kiritgan o'zgarishlaringiz faqat sizga ko'rinadi. Ularni barcha mijozlarga ko'rsatish uchun \"Serverga saqlash\" tugmasini bosing."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: async () => {
							setIsSaving(true);
							const success = await syncToSupabase(state);
							setIsSaving(false);
							if (success) alert("Barcha o'zgarishlar tarmoqqa saqlandi va endi hammaga ko'rinadi!");
							else alert("Saqlashda xatolik yuz berdi!");
						},
						disabled: isSaving,
						className: `${btn} bg-primary text-primary-foreground px-6 py-3 text-sm shadow-lg ${isSaving ? "opacity-50 cursor-not-allowed" : "hover:scale-105"} transition-all`,
						children: isSaving ? "Saqlanmoqda..." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), " Serverga saqlash"] })
					})
				]
			}),
			confirmDel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 grid place-items-center bg-black/80 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl border border-border bg-background p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold",
							children: "Mahsulot o'chirilsinmi?"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"“",
								confirmDel.name,
								"” butunlay o'chiriladi. Vaqtincha yashirish uchun “yashirish” tugmasidan foydalaning."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setConfirmDel(null),
								className: `${btn} flex-1 justify-center bg-secondary`,
								children: "Bekor qilish"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => deleteProduct(confirmDel),
								className: `${btn} flex-1 justify-center bg-red-600 text-white`,
								children: "O'chirish"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { AdminPage as component };
