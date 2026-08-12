import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { r as useMenu } from "./menuStore-lB1EmToj.mjs";
import { c as Phone, d as Instagram, f as Eye, g as ArrowLeft, i as Search, l as MapPin, m as Clock, r as Send, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DXaJvcLf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
function ProductModal({ product, onClose }) {
	const [swipeY, setSwipeY] = (0, import_react.useState)(0);
	const startYRef = (0, import_react.useRef)(0);
	const isSwipingRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
	}, [onClose]);
	const onTouchStart = (e) => {
		startYRef.current = e.touches[0].clientY;
		isSwipingRef.current = true;
		setSwipeY(0);
	};
	const onTouchMove = (e) => {
		if (!isSwipingRef.current) return;
		const delta = e.touches[0].clientY - startYRef.current;
		if (delta > 0) setSwipeY(delta);
	};
	const onTouchEnd = () => {
		if (!isSwipingRef.current) return;
		isSwipingRef.current = false;
		if (swipeY > 80) onClose();
		else setSwipeY(0);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm sm:p-4",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": product.name,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-full w-full flex-col bg-black sm:hidden",
			style: { transform: `translateY(${swipeY}px)` },
			onTouchStart,
			onTouchMove,
			onTouchEnd,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 py-3",
					onClick: onClose,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => {
							e.stopPropagation();
							onClose();
						},
						className: "grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-white/20",
						"aria-label": "Orqaga",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: (e) => {
							e.stopPropagation();
							onClose();
						},
						className: "grid h-11 w-11 place-items-center rounded-full bg-red-600 text-white shadow-lg transition-colors hover:bg-red-500",
						"aria-label": "Yopish",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-1 items-center justify-center px-4 pb-4",
					onClick: onClose,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: product.name,
						className: "max-h-[62vh] w-auto rounded-2xl object-contain",
						onClick: (e) => e.stopPropagation()
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shrink-0 border-t border-border bg-background/95 p-5",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-center text-xl font-extrabold leading-tight text-foreground",
							children: product.name
						}),
						product.qty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-sm font-medium text-muted-foreground",
							children: product.qty
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-2 block text-center text-2xl font-black text-primary",
							children: [fmt(product.price), " so'm"]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative hidden h-auto w-full max-w-md flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl sm:flex",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					"aria-label": "Yopish",
					className: "absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center rounded-full bg-red-600 text-white shadow-lg transition-colors hover:bg-red-500",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-1 flex-col items-center justify-center overflow-y-auto p-4 sm:aspect-[4/3] sm:p-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative w-full max-w-sm sm:max-w-none",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: product.image,
							alt: product.name,
							className: "mx-auto max-h-[60vh] w-auto rounded-2xl object-contain sm:max-h-[55vh] sm:rounded-none"
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 border-t border-border bg-background p-5 sm:rounded-b-3xl sm:p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-center text-xl font-extrabold leading-tight sm:text-2xl",
							children: product.name
						}),
						product.qty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-center text-sm font-medium text-muted-foreground",
							children: product.qty
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-center text-2xl font-black text-primary sm:text-3xl",
							children: [fmt(product.price), " so'm"]
						})
					]
				})
			]
		})]
	});
}
function ProductCard({ p, priority, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: "card-soft group flex flex-col overflow-hidden rounded-2xl text-left transition-transform hover:scale-[1.02] active:scale-95",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-square overflow-hidden bg-black/40",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: p.image,
				alt: p.name,
				loading: priority ? "eager" : "lazy",
				decoding: "async",
				className: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-2 p-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "line-clamp-2 text-sm font-bold leading-tight",
					children: p.name
				}), p.qty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[11px] text-muted-foreground",
					children: p.qty
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto flex items-center justify-between gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "whitespace-nowrap text-[13px] font-extrabold text-primary",
					children: [fmt(p.price), " so'm"]
				})
			})]
		})]
	});
}
function HomePage() {
	const { state } = useMenu();
	const brand = state.brand;
	const categories = (0, import_react.useMemo)(() => state.categories.filter((c) => !c.hidden), [state.categories]);
	const products = (0, import_react.useMemo)(() => state.products.filter((p) => !p.hidden), [state.products]);
	const [active, setActive] = (0, import_react.useState)(categories[0]?.id ?? "");
	const [q, setQ] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const headerRef = (0, import_react.useRef)(null);
	const filtersRef = (0, import_react.useRef)(null);
	const sectionRefs = (0, import_react.useRef)({});
	const observerRef = (0, import_react.useRef)(null);
	const isManualScrollRef = (0, import_react.useRef)(false);
	const filtered = (0, import_react.useMemo)(() => {
		const term = q.trim().toLowerCase();
		return products.filter((p) => !term || p.name.toLowerCase().includes(term));
	}, [q, products]);
	const groups = (0, import_react.useMemo)(() => categories.map((c) => ({
		...c,
		items: filtered.filter((p) => p.category === c.id)
	})).filter((g) => g.items.length > 0), [filtered, categories]);
	const getNavHeight = () => {
		const header = headerRef.current;
		const filters = filtersRef.current;
		if (!header || !filters) return 112;
		return header.offsetHeight + filters.offsetHeight + 8;
	};
	(0, import_react.useEffect)(() => {
		const update = () => {
			document.documentElement.style.setProperty("--scroll-padding-top", `${getNavHeight()}px`);
		};
		update();
		window.addEventListener("resize", update);
		return () => window.removeEventListener("resize", update);
	}, []);
	(0, import_react.useEffect)(() => {
		if (groups.length === 0) return;
		const observer = new IntersectionObserver((entries) => {
			if (isManualScrollRef.current) return;
			entries.forEach((entry) => {
				if (entry.isIntersecting) setActive(entry.target.getAttribute("data-category"));
			});
		}, {
			rootMargin: "-20% 0px -35% 0px",
			threshold: 0
		});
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
	const scrollToSection = (id) => {
		const el = sectionRefs.current[id];
		if (!el) return;
		setActive(id);
		isManualScrollRef.current = true;
		const navHeight = getNavHeight();
		const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
		window.scrollTo({
			top,
			behavior: "smooth"
		});
		window.setTimeout(() => {
			isManualScrollRef.current = false;
		}, 650);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "slate-bg",
				style: { backgroundImage: `url(${brand.texture})` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(229,62,62,0.16),transparent_45%),radial-gradient(circle_at_85%_80%,rgba(72,187,120,0.12),transparent_45%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				ref: headerRef,
				className: "sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: brand.logo,
						alt: "Sushi Master",
						className: "h-9 w-auto shrink-0 rounded-md sm:h-11"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "ml-auto flex shrink-0 items-center gap-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#menu",
							className: "hidden rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground sm:block",
							children: "Menyu"
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-6xl px-4 pb-6 pt-8 text-center sm:pt-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: brand.logo,
						alt: "Sushi Master logotipi",
						className: "mx-auto w-[min(80vw,420px)] rounded-2xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-5 text-5xl font-extrabold text-primary sm:text-7xl",
						children: "Menu"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto mt-3 max-w-md text-sm text-muted-foreground",
						children: brand.tagline
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: filtersRef,
				id: "menu",
				className: "sticky top-[57px] z-30 border-y border-border bg-background/90 backdrop-blur-md sm:top-[65px]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-6xl space-y-2 px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
						children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => scrollToSection(c.id),
							className: `shrink-0 rounded-full px-4 py-2 text-sm font-bold transition-colors sm:px-5 sm:text-base ${active === c.id ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`,
							children: c.label
						}, c.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: q,
								onChange: (e) => setQ(e.target.value),
								placeholder: "Qidirish...",
								className: "w-full rounded-full border border-border bg-input/60 py-2 pl-9 pr-9 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
							}),
							q && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setQ(""),
								"aria-label": "Tozalash",
								className: "absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground hover:text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-6",
				children: [groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-16 text-center text-sm text-muted-foreground",
					children: "Natija topilmadi"
				}), groups.map((g, gi) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					ref: (el) => {
						sectionRefs.current[g.id] = el;
					},
					"data-category": g.id,
					className: "mb-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "mb-3 flex items-center gap-3 text-xl font-extrabold sm:text-2xl",
						children: [
							g.label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-muted-foreground",
								children: [g.items.length, " ta"]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
						children: g.items.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, {
							p,
							priority: gi === 0 && i < 4,
							onClick: () => setSelected(p)
						}, p.id))
					})]
				}, g.id))]
			}),
			selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductModal, {
				product: selected,
				onClose: () => setSelected(null)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t border-border bg-background/80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: brand.logo,
							alt: "",
							className: "h-10 w-auto rounded-md"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: brand.tagline
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
							className: "space-y-2 text-sm text-muted-foreground",
							children: [
								brand.address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }),
										" ",
										brand.address
									]
								}),
								brand.hours && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 shrink-0 text-primary" }),
										" ",
										brand.hours
									]
								}),
								brand.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: `tel:${brand.phone.replace(/\s/g, "")}`,
									className: "flex items-center gap-2 hover:text-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4 shrink-0 text-primary" }),
										" ",
										brand.phone
									]
								}) })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [brand.instagram && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.instagram,
								target: "_blank",
								rel: "noreferrer",
								"aria-label": "Instagram",
								className: "rounded-full bg-secondary p-3 hover:bg-primary hover:text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" })
							}), brand.telegram && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: brand.telegram,
								target: "_blank",
								rel: "noreferrer",
								"aria-label": "Telegram",
								className: "rounded-full bg-secondary p-3 hover:bg-primary hover:text-primary-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-5 w-5" })
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "pb-6 text-center text-[11px] text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" Sushi Master"
					]
				})]
			})
		]
	});
}
//#endregion
export { HomePage as component };
