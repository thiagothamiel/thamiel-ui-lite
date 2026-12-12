"use client";
import { jsxs as u, jsx as e, Fragment as j } from "react/jsx-runtime";
import V, { forwardRef as _, useId as T, useState as k, createContext as Le, useEffect as P, useRef as S, useContext as Ee } from "react";
import { createPortal as Me } from "react-dom";
import * as R from "@radix-ui/react-dialog";
import * as F from "@radix-ui/react-dropdown-menu";
import * as K from "@radix-ui/react-popover";
import * as U from "@radix-ui/react-tooltip";
import * as G from "@radix-ui/react-tabs";
import * as O from "@radix-ui/react-accordion";
import { Zap as Re, X as I, TriangleAlert as Te, Users as oe, User as Se, Upload as de, Trash2 as Fe, Sun as Pe, Star as Z, Sparkles as xe, Shield as Be, Settings as Ie, Send as Ue, Search as Q, Plus as ee, Play as Oe, Pencil as he, MoreHorizontal as ue, Moon as je, Minus as me, MessageCircle as fe, Menu as qe, Mail as pe, Lock as He, LoaderCircle as ge, List as Ke, Link as We, LayoutGrid as Ge, Info as Ve, Image as _e, Home as be, CircleHelp as te, Heart as Qe, GripVertical as Je, Globe as Xe, Folder as ve, Filter as Ze, FileText as ae, File as Ye, EyeOff as ye, Eye as Ne, Ellipsis as et, Download as tt, Copy as at, Code2 as rt, Clock as nt, Clipboard as it, ChevronRight as J, ChevronLeft as re, ChevronDown as X, CheckCircle2 as Ce, CheckCheck as lt, Check as W, CalendarDays as we, Bell as st, ArrowUp as ct, ArrowRight as ot, ArrowLeft as dt, ArrowDown as ht, Workflow as ut, UserPlus as mt, Table2 as ft, ShoppingBag as pt, Plug as gt, PanelLeft as bt, MapPin as vt, Database as yt, Cookie as Nt, Contact as Ct, Circle as wt, ChevronsUpDown as kt, ChartNoAxesCombined as $t, Building2 as le, Braces as At, BookOpen as Dt, ArrowUpRight as zt, Activity as Lt, ChevronsLeft as Et, ChevronsRight as Mt } from "lucide-react";
import { useThemeAttributes as Rt } from "./theme.js";
const w = (...t) => t.filter(Boolean).join(" ");
function M(t, a, r) {
  const [n, i] = k(a);
  return [t === void 0 ? n : t, (l) => {
    t === void 0 && i(l), r?.(l);
  }];
}
const Tt = ["bg", "surface", "surface-alt", "text", "muted", "border", "brand", "brand-soft", "action", "on-action", "accent", "success", "warning", "danger", "radius", "font", "space", "control-height", "row-height"];
function ke(t) {
  const a = S(null), r = S(!1);
  return t && !r.current && typeof document < "u" && (a.current = document.activeElement instanceof HTMLElement ? document.activeElement : null), r.current = t, { onCloseAutoFocus: (n) => {
    n.preventDefault();
    const i = a.current;
    requestAnimationFrame(() => {
      i?.isConnected && i.focus();
    });
  } };
}
function q() {
  const t = Rt(), a = S(null), [r, n] = k({});
  return P(() => {
    const i = a.current;
    if (!i) return;
    const l = () => {
      const h = getComputedStyle(i), o = Object.fromEntries(Tt.map((m) => [`--th-${m}`, h.getPropertyValue(`--th-${m}`)]));
      n((m) => JSON.stringify(m) === JSON.stringify(o) ? m : o);
    };
    l();
    const s = new MutationObserver(l);
    let c = i.parentElement;
    for (; c; )
      s.observe(c, { attributes: !0, attributeFilter: ["class", "style", "data-theme", "data-mode", "data-density", "data-th-theme"] }), c = c.parentElement;
    return () => s.disconnect();
  }, []), { anchor: /* @__PURE__ */ e("span", { ref: a, className: "th-portal-anchor", "aria-hidden": "true" }), style: r, attributes: t };
}
const $e = { arrowDown: ht, arrowLeft: dt, arrowRight: ot, arrowUp: ct, bell: st, calendar: we, check: W, checkCheck: lt, checkCircle: Ce, chevronDown: X, chevronLeft: re, chevronRight: J, clipboard: it, clock: nt, code: rt, copy: at, download: tt, ellipsis: et, eye: Ne, eyeOff: ye, file: Ye, fileText: ae, filter: Ze, folder: ve, globe: Xe, grip: Je, heart: Qe, help: te, home: be, image: _e, info: Ve, grid: Ge, link: We, list: Ke, loader: ge, lock: He, mail: pe, menu: qe, message: fe, minus: me, moon: je, more: ue, pencil: he, play: Oe, plus: ee, search: Q, send: Ue, settings: Ie, shield: Be, sparkles: xe, star: Z, sun: Pe, trash: Fe, upload: de, user: Se, users: oe, warning: Te, x: I, zap: Re };
Object.assign($e, { activity: Lt, arrowUpRight: zt, bookOpen: Dt, braces: At, building: le, company: le, chartNoAxesCombined: $t, chevronsUpDown: kt, circle: wt, contact: Ct, cookie: Nt, database: yt, mapPin: vt, panelLeft: bt, plug: gt, shoppingBag: pt, table2: ft, userPlus: mt, workflow: ut, house: be, circleHelp: te, messageCircle: fe, calendarDays: we, fileText: ae, checkCircle2: Ce, email: pe, team: oe });
function B({ name: t, size: a = 20, label: r, className: n, ...i }) {
  const l = (t.charAt(0).toLowerCase() + t.slice(1)).replace(/[-_]([a-z0-9])/g, (c, h) => h.toUpperCase()), s = $e[l] ?? te;
  return /* @__PURE__ */ e(s, { size: a, strokeWidth: 1.75, className: w("th-icon", n), "aria-hidden": r ? void 0 : !0, role: r ? "img" : void 0, "aria-label": r, ...i });
}
function Ht({ as: t = "p", variant: a = "body", children: r, className: n, ...i }) {
  return V.createElement(t, { ...i, className: w("th-type", `th-type-${a}`, n) }, r);
}
const z = _(function({ variant: a = "primary", size: r = "md", loading: n, icon: i, children: l, className: s, disabled: c, type: h = "button", ...o }, m) {
  return /* @__PURE__ */ u("button", { ...o, ref: m, type: h, disabled: c || n, "aria-busy": n || void 0, className: w("th-button", `th-button-${a}`, `th-button-${r}`, !l && "th-button-icon", s), children: [
    n ? /* @__PURE__ */ e(Y, { size: 16, label: "Em andamento" }) : i,
    l
  ] });
});
function Kt({ children: t, label: a = "Ações", className: r }) {
  return /* @__PURE__ */ e("div", { role: "group", "aria-label": a, className: w("th-button-group", r), children: t });
}
function Wt({ external: t, disabled: a, children: r, className: n, ...i }) {
  return /* @__PURE__ */ u("a", { ...i, href: a ? void 0 : i.href, target: t ? "_blank" : i.target, rel: t ? "noopener noreferrer" : i.rel, "aria-disabled": a || void 0, className: w("th-link", n), children: [
    r,
    t && /* @__PURE__ */ e(B, { name: "arrowRight", size: 14 })
  ] });
}
function ne({ children: t, tone: a = "neutral", dot: r, className: n }) {
  return /* @__PURE__ */ u("span", { className: w("th-badge", `th-tone-${a}`, n), children: [
    r && /* @__PURE__ */ e("span", { className: "th-badge-dot" }),
    t
  ] });
}
function St({ name: t, src: a, size: r = "md", className: n }) {
  const [i, l] = k(!1);
  P(() => l(!1), [a]);
  const s = t.trim().split(/\s+/).slice(0, 2).map((c) => c[0]).join("").toUpperCase() || "?";
  return /* @__PURE__ */ e("span", { className: w("th-avatar", typeof r == "string" && `th-avatar-${r}`, n), style: typeof r == "number" ? { width: r, height: r } : void 0, role: "img", "aria-label": t, children: a && !i ? /* @__PURE__ */ e("img", { src: a, alt: "", onError: () => l(!0) }) : s });
}
function Gt({ people: t, max: a = 4 }) {
  return /* @__PURE__ */ u("div", { className: "th-avatar-group", children: [
    t.slice(0, a).map((r) => /* @__PURE__ */ e(St, { ...r }, r.name)),
    t.length > a && /* @__PURE__ */ u("span", { className: "th-avatar th-avatar-more", "aria-label": `Mais ${t.length - a} pessoas`, children: [
      "+",
      t.length - a
    ] })
  ] });
}
function Vt({ children: t, className: a, selected: r, ...n }) {
  return /* @__PURE__ */ e("div", { ...n, className: w("th-card", r && "th-card-selected", a), children: t });
}
function _t({ label: t, vertical: a = !1 }) {
  return /* @__PURE__ */ e("div", { role: "separator", "aria-orientation": a ? "vertical" : "horizontal", className: w("th-divider", a && "th-divider-vertical"), children: t && /* @__PURE__ */ e("span", { children: t }) });
}
function Qt({ items: t, maxItems: a = 5 }) {
  const [r, n] = k(!1), i = !r && t.length > a;
  return /* @__PURE__ */ e("nav", { className: "th-breadcrumb", "aria-label": "Caminho de navegação", children: /* @__PURE__ */ e("ol", { children: t.map((l, s) => i && s > 0 && s < t.length - 2 ? s === 1 ? /* @__PURE__ */ u("li", { children: [
    /* @__PURE__ */ e("button", { type: "button", onClick: () => n(!0), "aria-label": "Exibir caminho completo", children: /* @__PURE__ */ e(B, { name: "ellipsis", size: 16 }) }),
    /* @__PURE__ */ e(B, { name: "chevronRight", size: 14 })
  ] }, "expand") : null : /* @__PURE__ */ u("li", { children: [
    s === t.length - 1 ? /* @__PURE__ */ e("span", { "aria-current": "page", children: l.label }) : l.onClick ? /* @__PURE__ */ e("button", { type: "button", onClick: l.onClick, children: l.label }) : l.href ? /* @__PURE__ */ e("a", { href: l.href, children: l.label }) : /* @__PURE__ */ e("span", { children: l.label }),
    s < t.length - 1 && /* @__PURE__ */ e(B, { name: "chevronRight", size: 14 })
  ] }, `${l.label}-${s}`)) }) });
}
function Jt({ items: t, value: a, defaultValue: r, onValueChange: n, label: i = "Seções", className: l }) {
  return /* @__PURE__ */ u(G.Root, { value: a, defaultValue: r ?? t[0]?.value, onValueChange: n, className: w("th-tabs", l), children: [
    /* @__PURE__ */ e(G.List, { className: "th-tabs-list", "aria-label": i, children: t.map((s) => /* @__PURE__ */ u(G.Trigger, { className: "th-tab", value: s.value, disabled: s.disabled, children: [
      s.icon,
      s.label,
      s.count !== void 0 && /* @__PURE__ */ e(ne, { children: s.count })
    ] }, s.value)) }),
    t.filter((s) => s.content !== void 0).map((s) => /* @__PURE__ */ e(G.Content, { value: s.value, className: "th-tabs-content", children: s.content }, s.value))
  ] });
}
function Xt({ options: t, value: a, defaultValue: r, onValueChange: n, label: i = "Visualização" }) {
  const [l, s] = M(a, r ?? t[0]?.value, n), c = t.filter((h) => !h.disabled);
  return /* @__PURE__ */ e("div", { className: "th-segmented", role: "radiogroup", "aria-label": i, children: t.map((h) => /* @__PURE__ */ u("button", { type: "button", role: "radio", disabled: h.disabled, "aria-checked": h.value === l, tabIndex: h.value === l ? 0 : -1, onClick: () => s(h.value), onKeyDown: (o) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(o.key)) {
      o.preventDefault();
      const m = o.key === "ArrowLeft" || o.key === "ArrowUp" ? -1 : 1, f = c[(c.findIndex((b) => b.value === l) + m + c.length) % c.length];
      f && (s(f.value), o.currentTarget.parentElement?.querySelectorAll("button:not(:disabled)")[c.indexOf(f)]?.focus());
    }
  }, children: [
    h.icon,
    h.label
  ] }, h.value)) });
}
function Zt({ page: t, total: a, pageSize: r = 10, onPageChange: n, onPageSizeChange: i, pageSizes: l = [10, 25, 50] }) {
  const s = Math.max(1, Math.ceil(a / r));
  return /* @__PURE__ */ u("nav", { "aria-label": "Paginação", className: "th-pagination", children: [
    /* @__PURE__ */ e("span", { children: a ? `${(t - 1) * r + 1} a ${Math.min(t * r, a)} de ${a}` : "Nenhum registro" }),
    /* @__PURE__ */ u("div", { className: "th-inline", children: [
      i && /* @__PURE__ */ e("select", { className: "th-input th-page-size", "aria-label": "Registros por página", value: r, onChange: (c) => {
        i(Number(c.target.value)), n(1);
      }, children: l.map((c) => /* @__PURE__ */ u("option", { value: c, children: [
        c,
        " por página"
      ] }, c)) }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Primeira página", disabled: t <= 1, onClick: () => n(1), icon: /* @__PURE__ */ e(Et, { size: 16 }) }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Página anterior", disabled: t <= 1, onClick: () => n(t - 1), icon: /* @__PURE__ */ e(re, { size: 16 }) }),
      /* @__PURE__ */ u("span", { "aria-live": "polite", className: "th-page-number", children: [
        t,
        " / ",
        s
      ] }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Próxima página", disabled: t >= s, onClick: () => n(t + 1), icon: /* @__PURE__ */ e(J, { size: 16 }) }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Última página", disabled: t >= s, onClick: () => n(s), icon: /* @__PURE__ */ e(Mt, { size: 16 }) })
    ] })
  ] });
}
function Yt({ trigger: t, items: a, label: r = "Abrir menu", context: n = !1 }) {
  const i = q(), [l, s] = k(!1), c = (h) => h.map((o, m) => /* @__PURE__ */ u(V.Fragment, { children: [
    o.separator && /* @__PURE__ */ e(F.Separator, { className: "th-menu-separator" }),
    o.children ? /* @__PURE__ */ u(F.Sub, { children: [
      /* @__PURE__ */ u(F.SubTrigger, { className: "th-menu-item", children: [
        o.icon,
        /* @__PURE__ */ e("span", { children: o.label }),
        /* @__PURE__ */ e(J, { size: 14 })
      ] }),
      /* @__PURE__ */ e(F.Portal, { children: /* @__PURE__ */ e(F.SubContent, { className: "th-menu-content", ...i.attributes, style: i.style, sideOffset: 4, children: c(o.children) }) })
    ] }) : /* @__PURE__ */ u(F.Item, { disabled: o.disabled, onSelect: o.onSelect, className: w("th-menu-item", o.danger && "th-menu-danger"), children: [
      o.icon,
      /* @__PURE__ */ e("span", { children: o.label }),
      o.shortcut && /* @__PURE__ */ e("kbd", { children: o.shortcut })
    ] })
  ] }, `${o.label}-${m}`));
  return /* @__PURE__ */ u("span", { className: "th-inline-anchor", onKeyDown: n ? (h) => {
    (h.key === "ContextMenu" || h.key === "F10" && h.shiftKey) && (h.preventDefault(), s(!0));
  } : void 0, onContextMenu: n ? (h) => {
    h.preventDefault(), s(!0);
  } : void 0, children: [
    i.anchor,
    /* @__PURE__ */ u(F.Root, { open: l, onOpenChange: s, children: [
      /* @__PURE__ */ e(F.Trigger, { asChild: !0, children: t ?? /* @__PURE__ */ e(z, { variant: "secondary", "aria-label": r, icon: /* @__PURE__ */ e(ue, { size: 18 }) }) }),
      /* @__PURE__ */ e(F.Portal, { children: /* @__PURE__ */ e(F.Content, { className: "th-menu-content", ...i.attributes, style: i.style, sideOffset: 7, align: "start", children: c(a) }) })
    ] })
  ] });
}
function ea({ open: t, onOpenChange: a, items: r, placeholder: n = "Buscar uma ação ou página…" }) {
  const [i, l] = k(""), [s, c] = k(0), h = T(), o = r.filter((f) => `${f.label} ${f.group ?? ""}`.toLocaleLowerCase("pt-BR").includes(i.toLocaleLowerCase("pt-BR")));
  P(() => {
    t && (l(""), c(0));
  }, [t]);
  const m = (f) => {
    f.onSelect?.(), a(!1);
  };
  return /* @__PURE__ */ e(ze, { open: t, onOpenChange: a, title: "Busca rápida", description: "Encontre páginas e execute ações pelo teclado.", children: /* @__PURE__ */ u("div", { className: "th-command", children: [
    /* @__PURE__ */ e(x, { autoFocus: !0, value: i, placeholder: n, icon: /* @__PURE__ */ e(Q, { size: 18 }), role: "combobox", "aria-expanded": "true", "aria-controls": h, "aria-activedescendant": o[s] ? `${h}-${o[s].id}` : void 0, "aria-label": "Buscar comandos", onChange: (f) => {
      l(f.target.value), c(0);
    }, onKeyDown: (f) => {
      (f.key === "ArrowDown" || f.key === "ArrowUp") && (f.preventDefault(), c((b) => Math.max(0, Math.min(o.length - 1, b + (f.key === "ArrowDown" ? 1 : -1))))), f.key === "Enter" && o[s] && (f.preventDefault(), m(o[s]));
    } }),
    /* @__PURE__ */ e("div", { role: "listbox", id: h, className: "th-command-list", children: o.length ? o.map((f, b) => /* @__PURE__ */ u("div", { children: [
      f.group && f.group !== o[b - 1]?.group && /* @__PURE__ */ e("div", { className: "th-command-group", children: f.group }),
      /* @__PURE__ */ u("button", { type: "button", role: "option", "aria-selected": s === b, id: `${h}-${f.id}`, className: w("th-command-option", s === b && "th-command-active"), onMouseEnter: () => c(b), onClick: () => m(f), children: [
        f.icon,
        /* @__PURE__ */ e("span", { children: f.label }),
        f.shortcut && /* @__PURE__ */ e("kbd", { children: f.shortcut })
      ] })
    ] }, f.id)) : /* @__PURE__ */ e("p", { className: "th-muted th-center", children: "Nenhum comando encontrado." }) }),
    /* @__PURE__ */ e("small", { className: "th-muted", children: "↑ ↓ para navegar · Enter para selecionar · Esc para fechar" })
  ] }) });
}
function ta({ steps: t, current: a = 0, onStepChange: r }) {
  return /* @__PURE__ */ e("ol", { className: "th-stepper", children: t.map((n, i) => /* @__PURE__ */ e("li", { className: w("th-step", i < a && "th-step-complete", i === a && "th-step-current", n.error && "th-step-error"), "aria-current": i === a ? "step" : void 0, children: /* @__PURE__ */ u("button", { type: "button", disabled: !r, onClick: () => r?.(i), children: [
    /* @__PURE__ */ e("span", { className: "th-step-number", children: n.error ? /* @__PURE__ */ e(B, { name: "warning", size: 16 }) : i < a ? /* @__PURE__ */ e(W, { size: 16 }) : i + 1 }),
    /* @__PURE__ */ u("span", { children: [
      /* @__PURE__ */ e("strong", { children: n.title }),
      n.description && /* @__PURE__ */ e("small", { children: n.description })
    ] })
  ] }) }, n.title)) });
}
function aa({ nodes: t, value: a, defaultValue: r, onValueChange: n, defaultExpanded: i = [], label: l = "Pastas" }) {
  const [s, c] = M(a, r ?? t[0]?.id, n), [h, o] = k(new Set(i)), m = S(null), [f, b] = k(s), p = [], d = ($, L) => $.forEach((y) => {
    p.push({ node: y, parent: L }), h.has(y.id) && y.children && d(y.children, y.id);
  });
  d(t);
  const g = ($) => {
    b($), requestAnimationFrame(() => {
      Array.from(m.current?.querySelectorAll("[data-tree-id]") ?? []).find((y) => y.dataset.treeId === $)?.focus();
    });
  }, v = ($, L) => o((y) => {
    const A = new Set(y);
    return L ?? !A.has($) ? A.add($) : A.delete($), A;
  }), C = ($, L = 0) => $.map((y) => /* @__PURE__ */ u("li", { role: "none", children: [
    /* @__PURE__ */ u("div", { role: "treeitem", tabIndex: f === y.id ? 0 : -1, "aria-selected": s === y.id, "aria-expanded": y.children ? h.has(y.id) : void 0, "aria-level": L + 1, "data-tree-id": y.id, className: w("th-tree-item", s === y.id && "th-tree-selected"), style: { paddingInlineStart: 10 + L * 20 }, onFocus: () => b(y.id), onClick: () => {
      c(y.id), y.children && v(y.id);
    }, onKeyDown: (A) => {
      const E = p.findIndex((N) => N.node.id === y.id);
      ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End", "Enter", " "].includes(A.key) && A.preventDefault(), A.key === "ArrowDown" && g(p[Math.min(E + 1, p.length - 1)].node.id), A.key === "ArrowUp" && g(p[Math.max(E - 1, 0)].node.id), A.key === "Home" && g(p[0].node.id), A.key === "End" && g(p[p.length - 1].node.id), A.key === "ArrowRight" && y.children && (h.has(y.id) ? y.children[0] && g(y.children[0].id) : v(y.id, !0)), A.key === "ArrowLeft" && (h.has(y.id) ? v(y.id, !1) : p[E].parent && g(p[E].parent)), (A.key === "Enter" || A.key === " ") && (c(y.id), y.children && v(y.id));
    }, children: [
      y.children ? /* @__PURE__ */ e(B, { name: h.has(y.id) ? "chevronDown" : "chevronRight", size: 14 }) : /* @__PURE__ */ e("span", { className: "th-tree-spacer" }),
      y.icon ?? /* @__PURE__ */ e(B, { name: y.children ? "folder" : "file", size: 17 }),
      /* @__PURE__ */ e("span", { children: y.label })
    ] }),
    y.children && h.has(y.id) && /* @__PURE__ */ e("ul", { role: "group", children: C(y.children, L + 1) })
  ] }, y.id));
  return /* @__PURE__ */ e("ul", { role: "tree", ref: m, "aria-label": l, className: "th-tree", children: C(t) });
}
function ie({ label: t, id: a, hint: r, error: n, children: i, className: l }) {
  return /* @__PURE__ */ u("div", { className: w("th-field", l), children: [
    t && /* @__PURE__ */ e("label", { className: "th-label", htmlFor: a, children: t }),
    i,
    n ? /* @__PURE__ */ e("span", { className: "th-field-error", id: `${a}-error`, role: "alert", children: n }) : r ? /* @__PURE__ */ e("span", { className: "th-field-hint", id: `${a}-hint`, children: r }) : null
  ] });
}
function ra({ onSubmit: t, validate: a, children: r, className: n, ...i }) {
  const [l, s] = k([]);
  return /* @__PURE__ */ u("form", { ...i, noValidate: !0, className: w("th-form", n), onSubmit: (c) => {
    c.preventDefault();
    const h = c.currentTarget, o = new FormData(h), m = {};
    o.forEach((d, g) => {
      const v = o.getAll(g);
      m[g] = v.length > 1 ? v : v[0];
    });
    const f = Array.from(h.elements).filter((d) => "checkValidity" in d && !d.checkValidity()), b = a?.(m) ?? {}, p = [...f.map((d) => `${d.labels?.[0]?.textContent ?? d.name}: ${d.validity.valueMissing ? "preencha este campo." : d.validity.typeMismatch ? "informe um valor válido." : d.validity.tooShort ? "o conteúdo precisa de mais caracteres." : d.validity.rangeUnderflow || d.validity.rangeOverflow ? "use um valor dentro do intervalo permitido." : "confira o valor informado."}`), ...Object.values(b)];
    if (s(p), p.length) {
      const d = h.elements.namedItem(Object.keys(b)[0] ?? "");
      (f[0] ?? (d instanceof HTMLElement ? d : void 0))?.focus();
      return;
    }
    t?.(m, c);
  }, children: [
    l.length > 0 && /* @__PURE__ */ e(Ae, { tone: "danger", title: "Confira os campos antes de continuar", children: /* @__PURE__ */ e("ul", { className: "th-error-list", children: l.map((c, h) => /* @__PURE__ */ e("li", { children: c }, h)) }) }),
    r
  ] });
}
function Ft(t, a) {
  if (typeof a == "function") return a(t);
  const r = t.replace(/\D/g, "");
  return a === "cpf" ? r.slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1-$2") : a === "cnpj" ? r.slice(0, 14).replace(/(\d{2})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1/$2").replace(/(\d{4})(\d)/, "$1-$2") : a === "phone" ? r.slice(0, 11).replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{4,5})(\d{4})$/, "$1-$2") : r ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(r) / 100) : "";
}
const x = _(function({ label: a, hint: r, error: n, icon: i, trailing: l, mask: s, className: c, id: h, type: o = "text", onChange: m, ...f }, b) {
  const p = T(), d = h ?? p, [g, v] = k(!1);
  return /* @__PURE__ */ e(ie, { id: d, label: a, hint: r, error: n, className: c, children: /* @__PURE__ */ u("div", { className: w("th-input-wrap", n && "th-input-invalid", f.disabled && "th-input-disabled"), children: [
    i && /* @__PURE__ */ e("span", { className: "th-input-icon", children: i }),
    /* @__PURE__ */ e("input", { ...f, ref: b, id: d, type: o === "password" && g ? "text" : o, className: "th-input", "aria-invalid": !!n || void 0, "aria-describedby": n ? `${d}-error` : r ? `${d}-hint` : f["aria-describedby"], onChange: (C) => {
      s && (C.target.value = Ft(C.target.value, s)), m?.(C);
    } }),
    o === "password" && /* @__PURE__ */ e("button", { type: "button", className: "th-input-action", disabled: f.disabled, "aria-label": g ? "Ocultar senha" : "Mostrar senha", onClick: () => v(!g), children: g ? /* @__PURE__ */ e(ye, { size: 17 }) : /* @__PURE__ */ e(Ne, { size: 17 }) }),
    l && /* @__PURE__ */ e("span", { className: "th-input-trailing", children: l })
  ] }) });
}), na = _(function({ label: a, hint: r, error: n, showCount: i, autoGrow: l, id: s, className: c, onChange: h, ...o }, m) {
  const f = T(), b = s ?? f, [p, d] = k(String(o.value ?? o.defaultValue ?? "").length);
  return /* @__PURE__ */ u(ie, { id: b, label: a, hint: r, error: n, className: c, children: [
    /* @__PURE__ */ e("textarea", { ...o, id: b, ref: m, className: w("th-input", "th-textarea", n && "th-input-invalid"), "aria-invalid": !!n || void 0, "aria-describedby": n ? `${b}-error` : r ? `${b}-hint` : void 0, onChange: (g) => {
      d(g.target.value.length), l && (g.target.style.height = "auto", g.target.style.height = `${Math.min(g.target.scrollHeight, 320)}px`), h?.(g);
    } }),
    i && /* @__PURE__ */ u("small", { className: "th-counter", children: [
      o.value === void 0 ? p : String(o.value).length,
      o.maxLength ? ` / ${o.maxLength}` : "",
      " caracteres"
    ] })
  ] });
});
function ia({ label: t, value: a, defaultValue: r = 0, onValueChange: n, min: i = 0, max: l = 1 / 0, step: s = 1, disabled: c, ...h }) {
  const [o, m] = M(a, r, n), f = (b) => {
    Number.isNaN(b) || m(Math.max(i, Math.min(l, Math.round(b * 1e8) / 1e8)));
  };
  return /* @__PURE__ */ e(x, { ...h, label: t, type: "number", value: o, min: i, max: Number.isFinite(l) ? l : void 0, step: s, disabled: c, onChange: (b) => f(Number(b.target.value)), trailing: /* @__PURE__ */ u("span", { className: "th-number-actions", children: [
    /* @__PURE__ */ e("button", { type: "button", "aria-label": "Diminuir valor", disabled: c || o <= i, onClick: () => f(o - s), children: /* @__PURE__ */ e(me, { size: 14 }) }),
    /* @__PURE__ */ e("button", { type: "button", "aria-label": "Aumentar valor", disabled: c || o >= l, onClick: () => f(o + s), children: /* @__PURE__ */ e(ee, { size: 14 }) })
  ] }) });
}
const la = _(function({ label: a, hint: r, error: n, options: i, placeholder: l, id: s, className: c, ...h }, o) {
  const m = T(), f = s ?? m, b = [...new Set(i.map((p) => p.group))];
  return /* @__PURE__ */ e(ie, { id: f, label: a, hint: r, error: n, className: c, children: /* @__PURE__ */ u("div", { className: "th-select-wrap", children: [
    /* @__PURE__ */ u("select", { ...h, ref: o, id: f, className: w("th-input", "th-select", n && "th-input-invalid"), "aria-invalid": !!n || void 0, "aria-describedby": n ? `${f}-error` : r ? `${f}-hint` : void 0, children: [
      l && /* @__PURE__ */ e("option", { value: "", children: l }),
      b.map((p) => {
        const d = i.filter((g) => g.group === p).map((g) => /* @__PURE__ */ e("option", { value: g.value, disabled: g.disabled, children: g.label }, g.value));
        return p ? /* @__PURE__ */ e("optgroup", { label: p, children: d }, p) : /* @__PURE__ */ e(V.Fragment, { children: d }, "ungrouped");
      })
    ] }),
    /* @__PURE__ */ e(X, { size: 16, "aria-hidden": "true" })
  ] }) });
});
function sa({ options: t, label: a = "Selecione uma opção", placeholder: r = "Buscar…", multiple: n = !1, value: i, defaultValue: l, onValueChange: s, loading: c, disabled: h, onSearchChange: o }) {
  const [m, f] = M(i, l ?? (n ? [] : ""), s), [b, p] = k(""), [d, g] = k(!1), [v, C] = k(0), $ = T(), L = S(null), y = t.filter((N) => !N.disabled && N.label.toLocaleLowerCase("pt-BR").includes(b.toLocaleLowerCase("pt-BR"))), A = Array.isArray(m) ? m : m ? [m] : [], E = (N) => {
    f(n ? A.includes(N) ? A.filter((D) => D !== N) : [...A, N] : N), p(""), n || g(!1);
  };
  return P(() => {
    if (!d) return;
    const N = (D) => {
      L.current?.contains(D.target) || g(!1);
    };
    return document.addEventListener("pointerdown", N), () => document.removeEventListener("pointerdown", N);
  }, [d]), /* @__PURE__ */ u("div", { className: "th-combobox", ref: L, children: [
    /* @__PURE__ */ e(x, { label: a, disabled: h, value: d ? b : n ? "" : t.find((N) => N.value === m)?.label ?? "", placeholder: r, role: "combobox", "aria-autocomplete": "list", "aria-expanded": d, "aria-controls": `${$}-list`, "aria-activedescendant": d && y[v] ? `${$}-${v}` : void 0, icon: /* @__PURE__ */ e(Q, { size: 16 }), trailing: c ? /* @__PURE__ */ e(Y, { size: 16 }) : /* @__PURE__ */ e(X, { size: 16 }), onFocus: () => {
      g(!0), p("");
    }, onBlur: (N) => {
      L.current?.contains(N.relatedTarget) || g(!1);
    }, onChange: (N) => {
      p(N.target.value), o?.(N.target.value), g(!0), C(0);
    }, onKeyDown: (N) => {
      (N.key === "ArrowDown" || N.key === "ArrowUp") && (N.preventDefault(), g(!0), C((D) => Math.max(0, Math.min(y.length - 1, D + (N.key === "ArrowDown" ? 1 : -1))))), N.key === "Enter" && d && (N.preventDefault(), y[v] && E(y[v].value)), N.key === "Escape" && g(!1);
    } }),
    n && A.length > 0 && /* @__PURE__ */ e("div", { className: "th-chip-row", children: A.map((N) => /* @__PURE__ */ u("span", { className: "th-chip", children: [
      t.find((D) => D.value === N)?.label ?? N,
      /* @__PURE__ */ e("button", { type: "button", disabled: h, "aria-label": `Remover ${t.find((D) => D.value === N)?.label ?? N}`, onClick: () => f(A.filter((D) => D !== N)), children: /* @__PURE__ */ e(I, { size: 12 }) })
    ] }, N)) }),
    d && /* @__PURE__ */ e("div", { className: "th-combobox-list", role: "listbox", id: `${$}-list`, "aria-label": a, "aria-multiselectable": n, children: c ? /* @__PURE__ */ u("div", { className: "th-combobox-empty", children: [
      /* @__PURE__ */ e(Y, { size: 16 }),
      " Buscando opções…"
    ] }) : y.length ? y.map((N, D) => /* @__PURE__ */ u("button", { type: "button", role: "option", "aria-selected": A.includes(N.value), id: `${$}-${D}`, className: w("th-combobox-option", v === D && "th-combobox-option-active"), onMouseDown: (H) => H.preventDefault(), onMouseEnter: () => C(D), onClick: () => E(N.value), children: [
      /* @__PURE__ */ e("span", { children: N.label }),
      A.includes(N.value) && /* @__PURE__ */ e(W, { size: 16 })
    ] }, N.value)) : /* @__PURE__ */ e("div", { className: "th-combobox-empty", children: "Nenhuma opção encontrada." }) })
  ] });
}
function se({ label: t, description: a, indeterminate: r, className: n, ...i }) {
  const l = S(null);
  return P(() => {
    l.current && (l.current.indeterminate = !!r);
  }, [r]), /* @__PURE__ */ u("label", { className: w("th-choice", i.disabled && "th-choice-disabled", n), children: [
    /* @__PURE__ */ e("input", { ...i, type: "checkbox", ref: l, "aria-checked": r ? "mixed" : i.checked }),
    /* @__PURE__ */ u("span", { children: [
      /* @__PURE__ */ e("strong", { children: t }),
      a && /* @__PURE__ */ e("small", { children: a })
    ] })
  ] });
}
function ca({ label: t, options: a, value: r, defaultValue: n, onValueChange: i, cards: l = !1, name: s }) {
  const c = T(), [h, o] = M(r, n ?? "", i);
  return /* @__PURE__ */ u("fieldset", { className: w("th-radio-group", l && "th-radio-cards"), children: [
    /* @__PURE__ */ e("legend", { className: "th-label", children: t }),
    a.map((m) => /* @__PURE__ */ u("label", { className: w("th-choice", l && "th-radio-card", h === m.value && "th-choice-selected", m.disabled && "th-choice-disabled"), children: [
      /* @__PURE__ */ e("input", { type: "radio", name: s ?? c, value: m.value, checked: h === m.value, disabled: m.disabled, onChange: () => o(m.value) }),
      /* @__PURE__ */ u("span", { children: [
        /* @__PURE__ */ e("strong", { children: m.label }),
        m.description && /* @__PURE__ */ e("small", { children: m.description })
      ] })
    ] }, m.value))
  ] });
}
function oa({ label: t, description: a, checked: r, defaultChecked: n = !1, onCheckedChange: i, disabled: l, name: s }) {
  const [c, h] = M(r, n, i), o = T();
  return /* @__PURE__ */ u("div", { className: w("th-switch-row", l && "th-choice-disabled"), children: [
    /* @__PURE__ */ e("button", { type: "button", role: "switch", "aria-checked": c, "aria-labelledby": o, "aria-describedby": a ? `${o}-hint` : void 0, disabled: l, onClick: () => h(!c), className: "th-switch", children: /* @__PURE__ */ e("span", {}) }),
    /* @__PURE__ */ u("span", { children: [
      /* @__PURE__ */ e("label", { id: o, className: "th-label", onClick: () => !l && h(!c), children: t }),
      a && /* @__PURE__ */ e("small", { id: `${o}-hint`, className: "th-field-hint", children: a })
    ] }),
    s && /* @__PURE__ */ e("input", { type: "hidden", name: s, value: String(c) })
  ] });
}
function da({ label: t, value: a, defaultValue: r = 50, onValueChange: n, min: i = 0, max: l = 100, step: s = 1, marks: c, disabled: h, formatValue: o = String }) {
  const [m, f] = M(a, r, n), b = Array.isArray(m) ? m : [m], p = T();
  return /* @__PURE__ */ u("div", { className: "th-slider", children: [
    /* @__PURE__ */ u("div", { className: "th-between", children: [
      /* @__PURE__ */ e("label", { id: p, className: "th-label", children: t }),
      /* @__PURE__ */ e("output", { children: b.map(o).join(" a ") })
    ] }),
    b.map((d, g) => /* @__PURE__ */ e("input", { type: "range", "aria-label": b.length > 1 ? g === 0 ? `${t}, mínimo` : `${t}, máximo` : t, "aria-valuetext": o(d), min: i, max: l, step: s, disabled: h, value: d, onChange: (v) => {
      const C = Number(v.target.value);
      f(Array.isArray(m) ? g === 0 ? [Math.min(C, m[1]), m[1]] : [m[0], Math.max(C, m[0])] : C);
    } }, g)),
    c && /* @__PURE__ */ e("div", { className: "th-slider-marks", children: c.map((d) => /* @__PURE__ */ e("span", { children: o(d) }, d)) })
  ] });
}
function ha({ label: t = "Data", value: a, defaultValue: r = "", onValueChange: n, range: i, endValue: l, onEndValueChange: s, min: c, max: h, disabled: o, includeTime: m = !1 }) {
  const [f, b] = M(a, r, n), [p, d] = M(l, "", s);
  return /* @__PURE__ */ u("div", { className: "th-date-picker", children: [
    /* @__PURE__ */ e(x, { label: i ? `${t} inicial` : t, type: m ? "datetime-local" : "date", value: f, onChange: (g) => {
      b(g.target.value), p && g.target.value > p && d(g.target.value);
    }, min: c, max: h, disabled: o }),
    i && /* @__PURE__ */ e(x, { label: `${t} final`, type: m ? "datetime-local" : "date", value: p, onChange: (g) => d(g.target.value), min: f || c, max: h, disabled: o })
  ] });
}
function ua({ label: t = "Horário", value: a, defaultValue: r = "", onValueChange: n, timezone: i, min: l, max: s, step: c = 60, disabled: h }) {
  const [o, m] = M(a, r, n);
  return /* @__PURE__ */ e(x, { type: "time", label: t, value: o, min: l, max: s, step: c, disabled: h, onChange: (f) => m(f.target.value), hint: i ? `Fuso: ${i}` : void 0 });
}
function ma({ label: t = "Marcadores", value: a, defaultValue: r = [], onValueChange: n, suggestions: i = [], validate: l, max: s = 20, placeholder: c = "Digite e pressione Enter" }) {
  const [h, o] = M(a, r, n), [m, f] = k(""), [b, p] = k(""), d = T(), g = (v) => {
    const C = v.trim();
    if (!C) return;
    const $ = l?.(C);
    if ($) {
      p($);
      return;
    }
    if (h.length >= s) {
      p(`Adicione até ${s} marcadores.`);
      return;
    }
    if (h.some((L) => L.toLowerCase() === C.toLowerCase())) {
      p("Este marcador já foi adicionado.");
      return;
    }
    o([...h, C]), f(""), p("");
  };
  return /* @__PURE__ */ u("div", { className: "th-tag-input", children: [
    /* @__PURE__ */ e(x, { label: t, value: m, placeholder: c, error: b, list: `${d}-suggestions`, onChange: (v) => {
      f(v.target.value), p("");
    }, onKeyDown: (v) => {
      (v.key === "Enter" || v.key === ",") && (v.preventDefault(), g(m)), v.key === "Backspace" && !m && o(h.slice(0, -1));
    }, trailing: /* @__PURE__ */ e("button", { type: "button", className: "th-input-action", "aria-label": "Adicionar marcador", onClick: () => g(m), children: /* @__PURE__ */ e(ee, { size: 16 }) }) }),
    /* @__PURE__ */ e("datalist", { id: `${d}-suggestions`, children: i.filter((v) => !h.includes(v)).map((v) => /* @__PURE__ */ e("option", { value: v }, v)) }),
    /* @__PURE__ */ e("div", { className: "th-chip-row", children: h.map((v) => /* @__PURE__ */ u("span", { className: "th-chip", children: [
      v,
      /* @__PURE__ */ e("button", { type: "button", "aria-label": `Remover ${v}`, onClick: () => o(h.filter((C) => C !== v)), children: /* @__PURE__ */ e(I, { size: 13 }) })
    ] }, v)) })
  ] });
}
function Pt({ file: t }) {
  const [a, r] = k("");
  return P(() => {
    if (!t.type.startsWith("image/")) return;
    const n = URL.createObjectURL(t);
    return r(n), () => URL.revokeObjectURL(n);
  }, [t]), a ? /* @__PURE__ */ e("img", { className: "th-file-thumb", src: a, alt: "" }) : /* @__PURE__ */ e(ae, { size: 25 });
}
function fa({ label: t = "Adicionar arquivos", files: a, onFilesChange: r, multiple: n = !0, accept: i, maxSizeMB: l = 10, maxFiles: s = 10, disabled: c = !1 }) {
  const [h, o] = M(a, [], r), [m, f] = k([]), [b, p] = k(!1), d = S(null), g = T(), v = (C) => {
    if (c) return;
    const $ = [], L = C.filter((E) => E.size > l * 1024 * 1024 ? ($.push(`${E.name}: limite de ${l} MB excedido.`), !1) : i && !i.split(",").some((N) => {
      const D = N.trim().toLowerCase();
      return D.startsWith(".") ? E.name.toLowerCase().endsWith(D) : D.endsWith("/*") ? E.type.startsWith(D.slice(0, -1)) : E.type === D;
    }) ? ($.push(`${E.name}: formato não permitido.`), !1) : !0), A = (n ? [...h, ...L] : L.slice(0, 1)).filter((E, N, D) => D.findIndex((H) => H.name === E.name && H.size === E.size && H.lastModified === E.lastModified) === N);
    A.length > s && $.push(`Você pode selecionar até ${s} arquivos.`), o(A.slice(0, s)), f($);
  };
  return /* @__PURE__ */ u("div", { className: "th-file-upload", children: [
    /* @__PURE__ */ e("input", { ref: d, id: g, type: "file", hidden: !0, multiple: n, accept: i, disabled: c, onChange: (C) => {
      v(Array.from(C.target.files ?? [])), C.target.value = "";
    } }),
    /* @__PURE__ */ u("button", { type: "button", className: w("th-dropzone", b && "th-dropzone-active"), disabled: c, onClick: () => d.current?.click(), onDragOver: (C) => {
      C.preventDefault(), p(!0);
    }, onDragLeave: () => p(!1), onDrop: (C) => {
      C.preventDefault(), p(!1), v(Array.from(C.dataTransfer.files));
    }, children: [
      /* @__PURE__ */ e("span", { className: "th-dropzone-icon", children: /* @__PURE__ */ e(de, { size: 25 }) }),
      /* @__PURE__ */ e("strong", { children: t }),
      /* @__PURE__ */ e("span", { children: "Arraste os arquivos ou clique para escolher" }),
      /* @__PURE__ */ u("small", { children: [
        "Até ",
        l,
        " MB por arquivo",
        i ? ` · ${i}` : ""
      ] })
    ] }),
    m.length > 0 && /* @__PURE__ */ e(Ae, { tone: "danger", children: m.map((C) => /* @__PURE__ */ e("div", { children: C }, C)) }),
    h.length > 0 && /* @__PURE__ */ e("ul", { className: "th-file-list", children: h.map((C, $) => /* @__PURE__ */ u("li", { children: [
      /* @__PURE__ */ e(Pt, { file: C }),
      /* @__PURE__ */ u("span", { children: [
        /* @__PURE__ */ e("strong", { children: C.name }),
        /* @__PURE__ */ u("small", { children: [
          new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(C.size / 1024),
          " KB · Selecionado localmente"
        ] })
      ] }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": `Remover ${C.name}`, disabled: c, onClick: () => o(h.filter((L, y) => $ !== y)), icon: /* @__PURE__ */ e(I, { size: 16 }) })
    ] }, `${C.name}-${$}`)) })
  ] });
}
function pa({ label: t = "Código de verificação", length: a = 6, value: r, defaultValue: n = "", onValueChange: i, onComplete: l, disabled: s }) {
  const [c, h] = M(r, n, i), o = S([]), m = T(), f = (b, p) => {
    const d = b.replace(/\D/g, "");
    if (!d) return;
    const g = c.padEnd(a, " ").split("");
    [...d].forEach((C, $) => {
      p + $ < a && (g[p + $] = C);
    });
    const v = g.join("").trimEnd();
    h(v), o.current[Math.min(p + d.length, a - 1)]?.focus(), !v.includes(" ") && v.length === a && l?.(v);
  };
  return /* @__PURE__ */ u("div", { className: "th-otp", children: [
    /* @__PURE__ */ e("label", { id: m, className: "th-label", children: t }),
    /* @__PURE__ */ e("div", { role: "group", "aria-labelledby": m, className: "th-otp-boxes", children: Array.from({ length: a }, (b, p) => /* @__PURE__ */ e("input", { ref: (d) => {
      o.current[p] = d;
    }, value: c[p]?.trim() ?? "", disabled: s, inputMode: "numeric", pattern: "[0-9]*", maxLength: 1, autoComplete: p === 0 ? "one-time-code" : "off", "aria-label": `Dígito ${p + 1} de ${a}`, onFocus: (d) => d.target.select(), onChange: (d) => {
      if (d.target.value) f(d.target.value, p);
      else {
        const g = c.padEnd(a, " ").split("");
        g[p] = " ", h(g.join("").trimEnd());
      }
    }, onPaste: (d) => {
      d.preventDefault(), f(d.clipboardData.getData("text"), p);
    }, onKeyDown: (d) => {
      if (d.key === "ArrowLeft" && o.current[Math.max(0, p - 1)]?.focus(), d.key === "ArrowRight" && o.current[Math.min(a - 1, p + 1)]?.focus(), d.key === "Backspace" && !c[p]?.trim()) {
        d.preventDefault();
        const g = Math.max(p - 1, 0), v = c.padEnd(a, " ").split("");
        v[g] = " ", h(v.join("").trimEnd()), o.current[g]?.focus();
      }
    } }, p)) })
  ] });
}
function ce(t) {
  const a = t.slice(1).match(/.{2}/g)?.map((r) => parseInt(r, 16) / 255).map((r) => r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4) ?? [0, 0, 0];
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}
function ga({ label: t = "Cor", value: a, defaultValue: r = "#6358de", onValueChange: n, swatches: i = ["#6358de", "#17734d", "#1d4ed8", "#be185d", "#b45309", "#1b1b1b"] }) {
  const [l, s] = M(a, r, n), [c, h] = k(l), [o, m] = k(!1);
  P(() => h(l), [l]);
  const f = ce(l), b = 1.05 / (f + 0.05), p = (f + 0.05) / 0.05;
  return /* @__PURE__ */ u("div", { className: "th-color-picker", children: [
    /* @__PURE__ */ e(x, { label: t, value: c, error: o ? "Informe uma cor hexadecimal com seis caracteres." : void 0, onChange: (d) => {
      const g = d.target.value;
      h(g);
      const v = /^#[0-9a-f]{6}$/i.test(g);
      m(!v), v && s(g);
    }, icon: /* @__PURE__ */ e("input", { type: "color", value: l, "aria-label": `Escolher ${t.toLowerCase()}`, onChange: (d) => {
      s(d.target.value), m(!1);
    } }) }),
    /* @__PURE__ */ e("div", { className: "th-color-swatches", children: i.map((d) => /* @__PURE__ */ e("button", { type: "button", "aria-label": `Usar cor ${d}`, "aria-pressed": l.toLowerCase() === d.toLowerCase(), style: { backgroundColor: d }, onClick: () => {
      s(d), m(!1);
    }, children: l.toLowerCase() === d.toLowerCase() && /* @__PURE__ */ e(W, { size: 15, style: { color: ce(d) > 0.35 ? "#000" : "#fff" } }) }, d)) }),
    /* @__PURE__ */ u("div", { className: "th-color-contrast", style: { background: l, color: b >= p ? "#fff" : "#000" }, children: [
      "Aa ",
      /* @__PURE__ */ u("span", { children: [
        "Texto ",
        b >= p ? "branco" : "preto",
        " · contraste ",
        Math.max(b, p).toFixed(2),
        ":1"
      ] })
    ] })
  ] });
}
function ba({ label: t = "Avaliação", value: a, defaultValue: r = 0, onValueChange: n, max: i = 5, readOnly: l = !1 }) {
  const [s, c] = M(a, r, n), h = S(null);
  return /* @__PURE__ */ e("div", { className: "th-rating", role: l ? "img" : "radiogroup", "aria-label": l ? `${t}: ${s} de ${i}` : t, ref: h, children: Array.from({ length: i }, (o, m) => l ? /* @__PURE__ */ e(Z, { size: 25, className: w(m < s && "th-star-filled") }, m) : /* @__PURE__ */ e("button", { type: "button", role: "radio", "aria-checked": s === m + 1, "aria-label": `${m + 1} ${m ? "estrelas" : "estrela"}`, tabIndex: s === m + 1 || !s && m === 0 ? 0 : -1, onClick: () => c(m + 1), onKeyDown: (f) => {
    if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(f.key)) {
      f.preventDefault();
      const b = f.key === "Home" ? 1 : f.key === "End" ? i : Math.max(1, Math.min(i, s + (f.key === "ArrowRight" || f.key === "ArrowUp" ? 1 : -1)));
      c(b), h.current?.querySelectorAll("button")[b - 1]?.focus();
    }
  }, children: /* @__PURE__ */ e(Z, { size: 26, className: w(m < s && "th-star-filled") }) }, m)) });
}
function va({ options: t, value: a, defaultValue: r = [], onValueChange: n, labels: i = ["Disponíveis", "Selecionados"] }) {
  const [l, s] = M(a, r, n), [c, h] = k([]), [o, m] = k(["", ""]), f = (b) => {
    s(b ? [.../* @__PURE__ */ new Set([...l, ...c])] : l.filter((p) => !c.includes(p))), h([]);
  };
  return /* @__PURE__ */ e("div", { className: "th-transfer", children: [0, 1].map((b) => {
    const p = t.filter((d) => l.includes(d.value) === !!b && d.label.toLocaleLowerCase("pt-BR").includes(o[b].toLocaleLowerCase("pt-BR")));
    return /* @__PURE__ */ u(V.Fragment, { children: [
      b === 1 && /* @__PURE__ */ u("div", { className: "th-transfer-actions", children: [
        /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": "Adicionar selecionados à lista", disabled: !c.some((d) => !l.includes(d)), onClick: () => f(!0), icon: /* @__PURE__ */ e(J, { size: 16 }) }),
        /* @__PURE__ */ e(z, { variant: "secondary", size: "sm", "aria-label": "Remover selecionados da lista", disabled: !c.some((d) => l.includes(d)), onClick: () => f(!1), icon: /* @__PURE__ */ e(re, { size: 16 }) })
      ] }),
      /* @__PURE__ */ u("div", { className: "th-transfer-panel", children: [
        /* @__PURE__ */ u("div", { className: "th-transfer-heading", children: [
          /* @__PURE__ */ e("strong", { children: i[b] }),
          /* @__PURE__ */ e(ne, { children: p.length })
        ] }),
        /* @__PURE__ */ e(x, { "aria-label": `Buscar em ${i[b].toLowerCase()}`, placeholder: "Buscar…", value: o[b], icon: /* @__PURE__ */ e(Q, { size: 14 }), onChange: (d) => m(o.map((g, v) => v === b ? d.target.value : g)) }),
        /* @__PURE__ */ e(se, { label: "Selecionar todos", checked: !!p.length && p.every((d) => c.includes(d.value)), indeterminate: p.some((d) => c.includes(d.value)) && !p.every((d) => c.includes(d.value)), onChange: (d) => h(d.target.checked ? [.../* @__PURE__ */ new Set([...c, ...p.filter((g) => !g.disabled).map((g) => g.value)])] : c.filter((g) => !p.some((v) => v.value === g))) }),
        /* @__PURE__ */ e("div", { className: "th-transfer-items", children: p.length ? p.map((d) => /* @__PURE__ */ e(se, { label: d.label, disabled: d.disabled, checked: c.includes(d.value), onChange: (g) => h(g.target.checked ? [...c, d.value] : c.filter((v) => v !== d.value)) }, d.value)) : /* @__PURE__ */ e("p", { className: "th-muted th-small", children: "Nenhuma opção." }) })
      ] })
    ] }, b);
  }) });
}
function ya({ value: t, onSave: a, label: r = "Editar texto", validate: n }) {
  const [i, l] = k(!1), [s, c] = k(t), [h, o] = k(""), [m, f] = k(!1), b = S(null), p = () => {
    l(!1), o(""), requestAnimationFrame(() => b.current?.focus());
  }, d = async () => {
    const g = n?.(s);
    if (g) {
      o(g);
      return;
    }
    f(!0);
    try {
      await a(s), p();
    } catch {
      o("Não foi possível salvar. Tente novamente.");
    } finally {
      f(!1);
    }
  };
  return i ? /* @__PURE__ */ u("div", { className: "th-inline-edit", children: [
    /* @__PURE__ */ e(x, { autoFocus: !0, value: s, label: r, error: h, disabled: m, onChange: (g) => c(g.target.value), onKeyDown: (g) => {
      g.key === "Enter" && (g.preventDefault(), d()), g.key === "Escape" && p();
    } }),
    /* @__PURE__ */ e(z, { size: "sm", loading: m, onClick: () => {
      d();
    }, icon: /* @__PURE__ */ e(W, { size: 15 }), children: "Salvar" }),
    /* @__PURE__ */ e(z, { size: "sm", variant: "ghost", disabled: m, onClick: p, children: "Cancelar" })
  ] }) : /* @__PURE__ */ u("button", { ref: b, type: "button", className: "th-inline-edit-trigger", "aria-label": `${r}: ${t}`, onClick: () => {
    c(t), l(!0);
  }, children: [
    t || "Adicionar texto",
    /* @__PURE__ */ e(he, { size: 15 })
  ] });
}
function Ae({ title: t, children: a, tone: r = "info", action: n, onClose: i, className: l }) {
  return /* @__PURE__ */ u("div", { className: w("th-alert", `th-tone-${r}`, l), role: r === "danger" ? "alert" : "status", children: [
    /* @__PURE__ */ e(B, { name: r === "success" ? "checkCircle" : r === "danger" || r === "warning" ? "warning" : "info", size: 20 }),
    /* @__PURE__ */ u("div", { className: "th-alert-body", children: [
      t && /* @__PURE__ */ e("strong", { children: t }),
      a && /* @__PURE__ */ e("div", { children: a }),
      n && /* @__PURE__ */ e("div", { className: "th-alert-action", children: n })
    ] }),
    i && /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Fechar aviso", onClick: i, icon: /* @__PURE__ */ e(I, { size: 16 }) })
  ] });
}
function xt({ open: t, onOpenChange: a, title: r, description: n, tone: i = "success", duration: l = 5e3, action: s }) {
  const c = q(), [h, o] = k(!1), m = S(a), f = S(l);
  return m.current = a, P(() => {
    f.current = l;
  }, [t, l, r]), P(() => {
    if (!t || h || !l) return;
    const b = Date.now(), p = window.setTimeout(() => m.current(!1), f.current);
    return () => {
      window.clearTimeout(p), f.current = Math.max(0, f.current - (Date.now() - b));
    };
  }, [t, h, l, r]), /* @__PURE__ */ u(j, { children: [
    c.anchor,
    t && typeof document < "u" && Me(/* @__PURE__ */ u("div", { className: w("th-toast", `th-tone-${i}`), ...c.attributes, style: c.style, role: i === "danger" ? "alert" : "status", "aria-live": i === "danger" ? "assertive" : "polite", onMouseEnter: () => o(!0), onMouseLeave: () => o(!1), onFocus: () => o(!0), onBlur: () => o(!1), children: [
      /* @__PURE__ */ e(B, { name: i === "danger" ? "warning" : "checkCircle", size: 21 }),
      /* @__PURE__ */ u("div", { children: [
        /* @__PURE__ */ e("strong", { children: r }),
        n && /* @__PURE__ */ e("p", { children: n })
      ] }),
      s && /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", onClick: () => {
        s.onClick(), a(!1);
      }, children: s.label }),
      /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", onClick: () => a(!1), "aria-label": "Fechar notificação", icon: /* @__PURE__ */ e(I, { size: 15 }) })
    ] }), document.body)
  ] });
}
const De = Le(() => {
});
function Na({ children: t }) {
  const [a, r] = k(), [n, i] = k(!1);
  return /* @__PURE__ */ u(De.Provider, { value: (l) => {
    r(l), i(!0);
  }, children: [
    t,
    a && /* @__PURE__ */ e(xt, { ...a, open: n, onOpenChange: i })
  ] });
}
const Ca = () => Ee(De);
function wa({ children: t, content: a, side: r = "top" }) {
  const n = q();
  return /* @__PURE__ */ u(j, { children: [
    n.anchor,
    /* @__PURE__ */ e(U.Provider, { delayDuration: 250, children: /* @__PURE__ */ u(U.Root, { children: [
      /* @__PURE__ */ e(U.Trigger, { asChild: !0, children: t }),
      /* @__PURE__ */ e(U.Portal, { children: /* @__PURE__ */ u(U.Content, { className: "th-tooltip", ...n.attributes, style: n.style, side: r, sideOffset: 8, children: [
        a,
        /* @__PURE__ */ e(U.Arrow, { className: "th-tooltip-arrow" })
      ] }) })
    ] }) })
  ] });
}
function ka({ trigger: t, children: a, title: r, open: n, onOpenChange: i, align: l = "start" }) {
  const s = q();
  return /* @__PURE__ */ u(j, { children: [
    s.anchor,
    /* @__PURE__ */ u(K.Root, { open: n, onOpenChange: i, children: [
      /* @__PURE__ */ e(K.Trigger, { asChild: !0, children: t }),
      /* @__PURE__ */ e(K.Portal, { children: /* @__PURE__ */ u(K.Content, { className: "th-popover", "aria-label": r ?? "Informações contextuais", ...s.attributes, style: s.style, sideOffset: 8, align: l, children: [
        r && /* @__PURE__ */ u("div", { className: "th-popover-heading", children: [
          /* @__PURE__ */ e("strong", { children: r }),
          /* @__PURE__ */ e(K.Close, { asChild: !0, children: /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Fechar painel", icon: /* @__PURE__ */ e(I, { size: 15 }) }) })
        ] }),
        a
      ] }) })
    ] })
  ] });
}
function ze({ open: t, onOpenChange: a, title: r, description: n, children: i, footer: l, className: s }) {
  const c = q(), h = ke(t), o = T();
  return /* @__PURE__ */ u(j, { children: [
    c.anchor,
    /* @__PURE__ */ e(R.Root, { open: t, onOpenChange: a, children: /* @__PURE__ */ u(R.Portal, { children: [
      /* @__PURE__ */ e(R.Overlay, { className: "th-overlay" }),
      /* @__PURE__ */ u(R.Content, { className: w("th-dialog", s), ...c.attributes, style: c.style, ...h, "aria-describedby": n ? o : void 0, children: [
        /* @__PURE__ */ u("div", { className: "th-dialog-header", children: [
          /* @__PURE__ */ u("div", { children: [
            /* @__PURE__ */ e(R.Title, { className: "th-dialog-title", children: r }),
            n && /* @__PURE__ */ e(R.Description, { id: o, className: "th-dialog-description", children: n })
          ] }),
          /* @__PURE__ */ e(R.Close, { asChild: !0, children: /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Fechar diálogo", icon: /* @__PURE__ */ e(I, { size: 19 }) }) })
        ] }),
        /* @__PURE__ */ e("div", { className: "th-dialog-body", children: i }),
        l && /* @__PURE__ */ e("div", { className: "th-dialog-footer", children: l })
      ] })
    ] }) })
  ] });
}
function $a({ open: t, onOpenChange: a, title: r, description: n, children: i, footer: l, className: s }) {
  const c = q(), h = ke(t), o = T();
  return /* @__PURE__ */ u(j, { children: [
    c.anchor,
    /* @__PURE__ */ e(R.Root, { open: t, onOpenChange: a, children: /* @__PURE__ */ u(R.Portal, { children: [
      /* @__PURE__ */ e(R.Overlay, { className: "th-overlay" }),
      /* @__PURE__ */ u(R.Content, { className: w("th-drawer", s), ...c.attributes, style: c.style, ...h, "aria-describedby": n ? o : void 0, children: [
        /* @__PURE__ */ u("div", { className: "th-dialog-header", children: [
          /* @__PURE__ */ u("div", { children: [
            /* @__PURE__ */ e(R.Title, { className: "th-dialog-title", children: r }),
            n && /* @__PURE__ */ e(R.Description, { id: o, className: "th-dialog-description", children: n })
          ] }),
          /* @__PURE__ */ e(R.Close, { asChild: !0, children: /* @__PURE__ */ e(z, { variant: "ghost", size: "sm", "aria-label": "Fechar painel", icon: /* @__PURE__ */ e(I, { size: 19 }) }) })
        ] }),
        /* @__PURE__ */ e("div", { className: "th-dialog-body", children: i }),
        l && /* @__PURE__ */ e("div", { className: "th-dialog-footer", children: l })
      ] })
    ] }) })
  ] });
}
function Bt({ value: t, label: a, tone: r = "brand", showValue: n = !0 }) {
  const i = t === void 0 ? void 0 : Math.max(0, Math.min(100, t)), l = T();
  return /* @__PURE__ */ u("div", { className: w("th-progress", `th-tone-${r}`), children: [
    (a || n && i !== void 0) && /* @__PURE__ */ u("div", { className: "th-between", children: [
      /* @__PURE__ */ e("span", { id: l, children: a }),
      n && i !== void 0 && /* @__PURE__ */ u("span", { children: [
        Math.round(i),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-progress-track", role: "progressbar", "aria-label": a ?? "Progresso", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": i, children: /* @__PURE__ */ e("span", { className: w("th-progress-fill", i === void 0 && "th-progress-indeterminate"), style: i !== void 0 ? { width: `${i}%` } : void 0 }) })
  ] });
}
function Y({ size: t = 20, label: a = "Carregando" }) {
  return /* @__PURE__ */ e("span", { className: "th-spinner", role: "status", "aria-label": a, children: /* @__PURE__ */ e(ge, { width: t, height: t, "aria-hidden": "true" }) });
}
function Aa({ width: t = "100%", height: a = 16, circle: r, className: n }) {
  return /* @__PURE__ */ e("span", { "aria-hidden": "true", className: w("th-skeleton", r && "th-skeleton-circle", n), style: { width: t, height: a } });
}
function Da({ title: t, description: a, icon: r, action: n, compact: i, className: l }) {
  return /* @__PURE__ */ u("div", { className: w("th-empty-state", i && "th-empty-compact", l), children: [
    /* @__PURE__ */ e("div", { className: "th-empty-icon", children: r ?? /* @__PURE__ */ e(ve, { size: 34, strokeWidth: 1.35 }) }),
    /* @__PURE__ */ e("h3", { children: t }),
    a && /* @__PURE__ */ e("p", { children: a }),
    n && /* @__PURE__ */ e("div", { className: "th-empty-action", children: n })
  ] });
}
function za({ steps: t, open: a, onOpenChange: r, onComplete: n }) {
  const [i, l] = k(0), s = t[i];
  return P(() => {
    if (!a || !s) return;
    const c = document.querySelector(s.target);
    return c?.classList.add("th-tour-target"), c?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" }), () => c?.classList.remove("th-tour-target");
  }, [a, s]), s ? /* @__PURE__ */ e(ze, { open: a, onOpenChange: r, title: s.title, description: s.description, className: "th-tour-dialog", footer: /* @__PURE__ */ u(j, { children: [
    /* @__PURE__ */ e(z, { variant: "ghost", onClick: () => r(!1), children: "Continuar depois" }),
    /* @__PURE__ */ e(z, { variant: "secondary", disabled: i === 0, onClick: () => l(i - 1), children: "Voltar" }),
    /* @__PURE__ */ e(z, { onClick: () => {
      i < t.length - 1 ? l(i + 1) : (r(!1), l(0), n?.());
    }, children: i === t.length - 1 ? "Concluir" : "Próximo" })
  ] }), children: /* @__PURE__ */ u("div", { className: "th-tour-progress", children: [
    /* @__PURE__ */ u(ne, { tone: "brand", children: [
      "Etapa ",
      i + 1,
      " de ",
      t.length
    ] }),
    /* @__PURE__ */ e(Bt, { value: (i + 1) / t.length * 100, showValue: !1 })
  ] }) }) : null;
}
function La({ items: t, multiple: a = !1, defaultValue: r, value: n, onValueChange: i }) {
  const l = t.map((s) => /* @__PURE__ */ u(O.Item, { value: s.id, disabled: s.disabled, className: "th-accordion-item", children: [
    /* @__PURE__ */ e(O.Header, { className: "th-accordion-header", children: /* @__PURE__ */ u(O.Trigger, { className: "th-accordion-trigger", children: [
      s.title,
      /* @__PURE__ */ e(X, { size: 18 })
    ] }) }),
    /* @__PURE__ */ e(O.Content, { className: "th-accordion-content", children: s.content })
  ] }, s.id));
  return a ? /* @__PURE__ */ e(O.Root, { type: "multiple", className: "th-accordion", value: Array.isArray(n) ? n : n ? [n] : void 0, onValueChange: i, defaultValue: Array.isArray(r) ? r : r ? [r] : [], children: l }) : /* @__PURE__ */ e(O.Root, { type: "single", collapsible: !0, className: "th-accordion", value: typeof n == "string" ? n : n?.[0], onValueChange: i, defaultValue: typeof r == "string" ? r : r?.[0], children: l });
}
export {
  La as Accordion,
  Ae as Alert,
  St as Avatar,
  Gt as AvatarGroup,
  ne as Badge,
  Qt as Breadcrumb,
  z as Button,
  Kt as ButtonGroup,
  Vt as Card,
  se as Checkbox,
  ga as ColorPicker,
  sa as Combobox,
  ea as CommandPalette,
  ha as DatePicker,
  ze as Dialog,
  _t as Divider,
  $a as Drawer,
  Da as EmptyState,
  fa as FileUpload,
  ra as Form,
  za as GuidedTour,
  B as Icon,
  ya as InlineEdit,
  Wt as Link,
  Yt as Menu,
  ia as NumberInput,
  pa as OTPInput,
  Zt as Pagination,
  ka as Popover,
  Bt as Progress,
  ca as RadioGroup,
  ba as Rating,
  Xt as SegmentedControl,
  la as Select,
  Aa as Skeleton,
  da as Slider,
  Y as Spinner,
  ta as Stepper,
  oa as Switch,
  Jt as Tabs,
  ma as TagInput,
  na as TextArea,
  x as TextField,
  ua as TimePicker,
  xt as Toast,
  Na as ToastProvider,
  wa as Tooltip,
  va as TransferList,
  aa as TreeView,
  Ht as Typography,
  w as cx,
  Ca as useToast
};
