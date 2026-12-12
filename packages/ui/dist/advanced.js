"use client";
import { jsx as e, jsxs as t, Fragment as de } from "react/jsx-runtime";
import ve, { lazy as G, useId as fe, useState as k, Suspense as X, useRef as Y, useMemo as De, useEffect as ne } from "react";
import { ChevronLeft as ce, ChevronRight as _, Plus as ae, Trash2 as le, Check as he, Clipboard as be, Download as ue, Search as ie, Settings2 as ze, ChevronDown as ge, Pencil as ye, ArrowUp as Ne, ArrowDown as ke, ChevronsLeft as Le, ChevronsRight as Ie, Folder as se, Upload as Me, Grid2X2 as Ee, List as Fe, File as Ce, X as Ae } from "lucide-react";
function we(a, i, l = "application/json") {
  const u = URL.createObjectURL(new Blob([i], { type: l })), s = document.createElement("a");
  s.href = u, s.download = a, s.click(), setTimeout(() => URL.revokeObjectURL(u), 1e3);
}
async function Se(a) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(a);
    return;
  }
  const i = document.createElement("textarea");
  i.value = a, i.style.position = "fixed", i.style.opacity = "0", document.body.appendChild(i), i.select();
  const l = document.execCommand("copy");
  if (i.remove(), !l) throw new Error("Cópia indisponível");
}
function Z(a, i, l) {
  const [u, s] = k(a ?? i), m = Y(a);
  return ne(() => {
    if (a === void 0) return;
    let f = a !== m.current;
    if (f)
      try {
        f = JSON.stringify(a) !== JSON.stringify(m.current);
      } catch {
      }
    f && s(a), m.current = a;
  }, [a]), [u, (f) => {
    const p = typeof f == "function" ? f(u) : f;
    s(p), l?.(p);
  }];
}
function S({ children: a, className: i = "", ...l }) {
  return /* @__PURE__ */ e("button", { type: "button", className: `th-ad-btn ${i}`, ...l, children: a });
}
const ee = () => /* @__PURE__ */ e("div", { className: "th-ad-loading", role: "status", children: "Carregando ferramenta…" });
function _e({ data: a, columns: i, title: l = "Registros", searchable: u = !0, pageSize: s = 5, onRowClick: m, onSelectionChange: c, onDataChange: f, editable: p = !1, actions: b, emptyMessage: h = "Nenhum registro encontrado." }) {
  const [N, g] = Z(a, a, f), [d, y] = k(""), [x, w] = k(null), [E, $] = k(1), [z, T] = k(s), [r, C] = k([]), [L, F] = k([]), [B, j] = k(""), [q, v] = k(String(i[0]?.key ?? "")), [n, I] = k(""), [M, K] = k(!1), re = Y(null), me = fe(), P = (o, D) => o[D], J = De(() => {
    const o = N.filter((D) => (!d || i.some((W) => String(P(D, String(W.key)) ?? "").toLocaleLowerCase().includes(d.toLocaleLowerCase()))) && (!n || String(P(D, q) ?? "").toLocaleLowerCase().includes(n.toLocaleLowerCase())));
    return x && o.sort((D, W) => {
      const A = P(D, x.key), R = P(W, x.key);
      return (typeof A == "number" && typeof R == "number" ? A - R : String(A ?? "").localeCompare(String(R ?? ""), "pt-BR", { numeric: !0 })) * x.direction;
    }), o;
  }, [N, d, n, q, x, i]), Q = Math.max(1, Math.ceil(J.length / z)), U = Math.min(E, Q), V = J.slice((U - 1) * z, U * z), H = i.filter((o) => !L.includes(String(o.key))).sort((o, D) => +(String(D.key) === B) - +(String(o.key) === B)), te = V.length > 0 && V.every((o) => r.includes(o.id));
  ne(() => {
    re.current && (re.current.indeterminate = !te && V.some((o) => r.includes(o.id)));
  }, [te, r, V]);
  const oe = (o) => {
    C(o), c?.(o);
  }, pe = (o = !1) => {
    const D = o ? J.filter((A) => r.includes(A.id)) : J, W = (A) => {
      const R = String(A ?? "");
      return `"${(/^[\t\r\n ]*[=+\-@]/.test(R) ? "'" : "") + R.replaceAll('"', '""')}"`;
    };
    we("registros.csv", "\uFEFF" + [H.map((A) => W(A.label)).join(";"), ...D.map((A) => H.map((R) => W(P(A, String(R.key)))).join(";"))].join(`\r
`), "text/csv;charset=utf-8");
  };
  return /* @__PURE__ */ t("section", { className: "th-data-table", "aria-label": l, children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ t("div", { className: "th-ad-title", children: [
        /* @__PURE__ */ e("strong", { children: l }),
        /* @__PURE__ */ e("span", { className: "th-ad-count", children: N.length })
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        b,
        /* @__PURE__ */ t(S, { onClick: () => pe(), children: [
          /* @__PURE__ */ e(ue, { size: 15 }),
          "Exportar"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar th-ad-toolbar-sub", children: [
      u && /* @__PURE__ */ t("label", { className: "th-ad-search", children: [
        /* @__PURE__ */ e(ie, { size: 16 }),
        /* @__PURE__ */ e("span", { className: "th-ad-sr", children: "Buscar registros" }),
        /* @__PURE__ */ e("input", { value: d, onChange: (o) => {
          y(o.target.value), $(1);
        }, placeholder: "Buscar nos registros…" })
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ t("details", { className: "th-ad-details", children: [
          /* @__PURE__ */ t("summary", { className: "th-ad-btn", children: [
            /* @__PURE__ */ e(ze, { size: 15 }),
            "Filtros",
            n && /* @__PURE__ */ e("span", { className: "th-ad-dot" })
          ] }),
          /* @__PURE__ */ t("div", { className: "th-ad-floating", children: [
            /* @__PURE__ */ t("label", { children: [
              "Campo",
              /* @__PURE__ */ e("select", { value: q, onChange: (o) => v(o.target.value), children: i.map((o) => /* @__PURE__ */ e("option", { value: String(o.key), children: o.label }, String(o.key))) })
            ] }),
            /* @__PURE__ */ t("label", { children: [
              "Contém",
              /* @__PURE__ */ e("input", { value: n, onChange: (o) => {
                I(o.target.value), $(1);
              }, placeholder: "Digite um valor" })
            ] }),
            /* @__PURE__ */ e(S, { onClick: () => I(""), children: "Limpar filtro" })
          ] })
        ] }),
        /* @__PURE__ */ t("details", { className: "th-ad-details", children: [
          /* @__PURE__ */ t("summary", { className: "th-ad-btn", children: [
            "Colunas",
            /* @__PURE__ */ e(ge, { size: 14 })
          ] }),
          /* @__PURE__ */ t("div", { className: "th-ad-floating", children: [
            i.map((o) => /* @__PURE__ */ t("label", { className: "th-ad-check-label", children: [
              /* @__PURE__ */ e("input", { type: "checkbox", checked: !L.includes(String(o.key)), disabled: H.length === 1 && !L.includes(String(o.key)), onChange: () => F(L.includes(String(o.key)) ? L.filter((D) => D !== String(o.key)) : [...L, String(o.key)]) }),
              o.label
            ] }, String(o.key))),
            /* @__PURE__ */ t("label", { children: [
              "Fixar coluna",
              /* @__PURE__ */ t("select", { value: B, onChange: (o) => j(o.target.value), children: [
                /* @__PURE__ */ e("option", { value: "", children: "Nenhuma" }),
                i.map((o) => /* @__PURE__ */ e("option", { value: String(o.key), children: o.label }, String(o.key)))
              ] })
            ] })
          ] })
        ] }),
        p && /* @__PURE__ */ t(S, { "aria-pressed": M, onClick: () => K(!M), children: [
          /* @__PURE__ */ e(ye, { size: 14 }),
          M ? "Concluir edição" : "Editar"
        ] })
      ] })
    ] }),
    r.length > 0 && /* @__PURE__ */ t("div", { className: "th-ad-selection", role: "status", children: [
      /* @__PURE__ */ t("strong", { children: [
        r.length,
        " selecionado",
        r.length > 1 ? "s" : ""
      ] }),
      /* @__PURE__ */ e(S, { onClick: () => pe(!0), children: "Exportar seleção" }),
      /* @__PURE__ */ e(S, { onClick: () => oe([]), children: "Limpar seleção" })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-ad-table-scroll", children: /* @__PURE__ */ t("table", { children: [
      /* @__PURE__ */ t("caption", { className: "th-ad-sr", children: [
        l,
        ". Use os cabeçalhos para ordenar."
      ] }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
        /* @__PURE__ */ e("th", { className: "th-ad-select-cell", children: /* @__PURE__ */ e("input", { ref: re, type: "checkbox", "aria-label": "Selecionar esta página", checked: te, onChange: () => oe(te ? r.filter((o) => !V.some((D) => D.id === o)) : [.../* @__PURE__ */ new Set([...r, ...V.map((o) => o.id)])]) }) }),
        H.map((o) => /* @__PURE__ */ e("th", { className: B === String(o.key) ? "th-ad-sticky" : "", style: { width: o.width }, "aria-sort": x?.key === o.key ? x.direction === 1 ? "ascending" : "descending" : "none", children: o.sortable === !1 ? o.label : /* @__PURE__ */ t("button", { type: "button", onClick: () => w({ key: String(o.key), direction: x?.key === o.key && x.direction === 1 ? -1 : 1 }), children: [
          o.label,
          x?.key === o.key ? x.direction === 1 ? /* @__PURE__ */ e(Ne, { size: 13 }) : /* @__PURE__ */ e(ke, { size: 13 }) : /* @__PURE__ */ e(ge, { size: 13 })
        ] }) }, String(o.key)))
      ] }) }),
      /* @__PURE__ */ t("tbody", { children: [
        V.map((o) => /* @__PURE__ */ t("tr", { "data-selected": r.includes(o.id), children: [
          /* @__PURE__ */ e("td", { className: "th-ad-select-cell", children: /* @__PURE__ */ e("input", { type: "checkbox", "aria-label": `Selecionar registro ${o.id}`, checked: r.includes(o.id), onChange: () => oe(r.includes(o.id) ? r.filter((D) => D !== o.id) : [...r, o.id]) }) }),
          H.map((D, W) => /* @__PURE__ */ e("td", { className: B === String(D.key) ? "th-ad-sticky" : "", children: M && D.key !== "id" && !D.render ? /* @__PURE__ */ e("input", { "aria-label": `${D.label}, registro ${o.id}`, value: String(P(o, String(D.key)) ?? ""), onChange: (A) => g(N.map((R) => R.id === o.id ? { ...R, [D.key]: typeof P(o, String(D.key)) == "number" ? Number(A.target.value) : A.target.value } : R)) }) : m && W === 0 ? /* @__PURE__ */ e("button", { className: "th-ad-text-button", type: "button", onClick: () => m(o), children: D.render ? D.render(o) : String(P(o, String(D.key)) ?? "—") }) : D.render ? D.render(o) : String(P(o, String(D.key)) ?? "—") }, String(D.key)))
        ] }, o.id)),
        V.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: H.length + 1, children: /* @__PURE__ */ t("div", { className: "th-ad-empty", children: [
          /* @__PURE__ */ e(ie, { size: 24 }),
          /* @__PURE__ */ e("strong", { children: h }),
          /* @__PURE__ */ e("span", { children: "Experimente ajustar a busca ou os filtros." }),
          /* @__PURE__ */ e(S, { onClick: () => {
            y(""), I("");
          }, children: "Limpar busca e filtros" })
        ] }) }) })
      ] })
    ] }) }),
    /* @__PURE__ */ t("div", { className: "th-ad-pagination", children: [
      /* @__PURE__ */ t("span", { role: "status", children: [
        J.length === 0 ? "0" : `${(U - 1) * z + 1} a ${Math.min(U * z, J.length)}`,
        " de ",
        J.length,
        " registros"
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e("label", { htmlFor: me, children: "Por página" }),
        /* @__PURE__ */ e("select", { id: me, value: z, onChange: (o) => {
          T(Number(o.target.value)), $(1);
        }, children: [.../* @__PURE__ */ new Set([s, 5, 10, 25, 50])].sort((o, D) => o - D).map((o) => /* @__PURE__ */ e("option", { children: o }, o)) }),
        /* @__PURE__ */ e(S, { "aria-label": "Primeira página", disabled: U === 1, onClick: () => $(1), children: /* @__PURE__ */ e(Le, { size: 16 }) }),
        /* @__PURE__ */ e(S, { "aria-label": "Página anterior", disabled: U === 1, onClick: () => $(U - 1), children: /* @__PURE__ */ e(ce, { size: 16 }) }),
        /* @__PURE__ */ t("span", { children: [
          U,
          " / ",
          Q
        ] }),
        /* @__PURE__ */ e(S, { "aria-label": "Próxima página", disabled: U === Q, onClick: () => $(U + 1), children: /* @__PURE__ */ e(_, { size: 16 }) }),
        /* @__PURE__ */ e(S, { "aria-label": "Última página", disabled: U === Q, onClick: () => $(Q), children: /* @__PURE__ */ e(Ie, { size: 16 }) })
      ] })
    ] })
  ] });
}
function Ze({ items: a, columns: i = 2 }) {
  return /* @__PURE__ */ e("dl", { className: "th-description-list", style: { "--th-description-cols": i }, children: a.map((l, u) => /* @__PURE__ */ t("div", { children: [
    /* @__PURE__ */ e("dt", { children: l.label }),
    /* @__PURE__ */ e("dd", { children: l.value })
  ] }, `${l.label}-${u}`)) });
}
function et({ items: a, selectable: i = !1, onSelect: l, onAction: u, actionLabel: s = "Abrir", maxHeight: m }) {
  const [c, f] = k([]), p = [...new Set(a.map((b) => b.group ?? ""))];
  return /* @__PURE__ */ t("div", { className: "th-data-list", style: { maxHeight: m, overflowY: m ? "auto" : void 0 }, children: [
    p.map((b) => /* @__PURE__ */ t("section", { "aria-label": b || "Itens", children: [
      b && /* @__PURE__ */ e("h4", { children: b }),
      /* @__PURE__ */ e("ul", { children: a.filter((h) => (h.group ?? "") === b).map((h) => /* @__PURE__ */ t("li", { children: [
        i && /* @__PURE__ */ e("input", { type: "checkbox", "aria-label": `Selecionar ${h.title}`, checked: c.includes(h.id), onChange: () => {
          const N = c.includes(h.id) ? c.filter((g) => g !== h.id) : [...c, h.id];
          f(N), l?.(N);
        } }),
        h.icon && /* @__PURE__ */ e("span", { className: "th-ad-item-icon", children: h.icon }),
        /* @__PURE__ */ t("div", { className: "th-ad-list-content", children: [
          /* @__PURE__ */ e("strong", { children: h.title }),
          h.description && /* @__PURE__ */ e("p", { children: h.description })
        ] }),
        h.meta && /* @__PURE__ */ e("span", { children: h.meta }),
        u && /* @__PURE__ */ e(S, { "aria-label": `${s}: ${h.title}`, onClick: () => u(h), children: /* @__PURE__ */ e(_, { size: 17 }) })
      ] }, h.id)) })
    ] }, b)),
    a.length === 0 && /* @__PURE__ */ e("p", { className: "th-ad-empty", children: "Nenhum item disponível." })
  ] });
}
function tt({ items: a }) {
  return /* @__PURE__ */ e("ol", { className: "th-timeline", children: a.map((i) => /* @__PURE__ */ t("li", { children: [
    /* @__PURE__ */ e("span", { className: `th-timeline-dot th-timeline-${i.status ?? "neutral"}`, children: i.icon ?? /* @__PURE__ */ e(he, { size: 12 }) }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ t("div", { className: "th-timeline-heading", children: [
        /* @__PURE__ */ e("strong", { children: i.title }),
        i.time && /* @__PURE__ */ e("time", { children: i.time })
      ] }),
      i.description && /* @__PURE__ */ e("p", { children: i.description })
    ] })
  ] }, i.id)) });
}
function at({ label: a, value: i, change: l, trend: u, description: s, sentiment: m }) {
  const c = Array.isArray(u) ? u : [18, 28, 23, 35, 31, 42, 39, 50], f = Math.max(...c, 1), p = Math.min(...c, 0), b = c.map((N, g) => `${g * 120 / Math.max(c.length - 1, 1)},${40 - (N - p) * 34 / Math.max(f - p, 1)}`).join(" "), h = u === "down" || String(l ?? "").startsWith("-");
  return /* @__PURE__ */ t("article", { className: "th-metric", children: [
    /* @__PURE__ */ e("p", { children: a }),
    /* @__PURE__ */ t("div", { className: "th-metric-main", children: [
      /* @__PURE__ */ e("strong", { children: i }),
      Array.isArray(u) && /* @__PURE__ */ e("svg", { viewBox: "0 0 120 44", "aria-label": `Tendência de ${a}`, role: "img", children: /* @__PURE__ */ e("polyline", { points: b, fill: "none", stroke: "currentColor", strokeWidth: "2" }) })
    ] }),
    (l !== void 0 || s) && /* @__PURE__ */ t("div", { className: "th-metric-caption", children: [
      l !== void 0 && /* @__PURE__ */ t("span", { className: m === "neutral" ? "" : m === "positive" ? "th-metric-positive" : m === "negative" || h ? "th-metric-negative" : "th-metric-positive", children: [
        h ? /* @__PURE__ */ e(ke, { size: 13 }) : /* @__PURE__ */ e(Ne, { size: 13 }),
        " ",
        l
      ] }),
      /* @__PURE__ */ e("span", { children: s ?? "em relação ao período anterior" })
    ] })
  ] });
}
function it({ type: a = "line", data: i, title: l = "Visão geral", height: u = 240, series: s }) {
  const [m, c] = k(null), [f, p] = k(!1), [b, h] = k(!1), N = s?.length ? s : [{ key: "value", label: "Total" }, ...i.some((v) => v.secondary !== void 0) ? [{ key: "secondary", label: "Período anterior" }] : []], g = N[1]?.key, d = Math.max(1, ...i.map((v) => Number(v.value) + (a === "stacked" && !f && g ? Number(v[g] ?? 0) : 0)), ...i.map((v) => Number(g ? v[g] ?? 0 : 0))), y = 44, x = 16, w = 18, E = 34, $ = 640, z = u, T = $ - y - x, r = z - w - E, C = T / Math.max(i.length, 1), L = (v) => y + C * (v + 0.5), F = (v) => w + r - v / d * r, B = (v) => i.map((n, I) => `${L(I)},${F(Number(n[v] ?? 0))}`).join(" "), j = i.reduce((v, n) => v + Math.max(0, n.value), 0);
  let q = 0;
  return /* @__PURE__ */ t("section", { className: "th-chart", "aria-label": l, children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: l }),
      /* @__PURE__ */ e(S, { onClick: () => h(!b), children: b ? "Ver gráfico" : "Ver dados" })
    ] }),
    b ? /* @__PURE__ */ e("div", { className: "th-ad-table-scroll", children: /* @__PURE__ */ t("table", { className: "th-chart-data", children: [
      /* @__PURE__ */ t("caption", { className: "th-ad-sr", children: [
        "Dados de ",
        l
      ] }),
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { children: [
        /* @__PURE__ */ e("th", { children: "Período" }),
        N.map((v) => /* @__PURE__ */ e("th", { children: v.label }, v.key))
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: i.map((v, n) => /* @__PURE__ */ t("tr", { children: [
        /* @__PURE__ */ e("th", { children: v.label }),
        N.map((I) => /* @__PURE__ */ e("td", { children: Number(v[I.key] ?? 0).toLocaleString("pt-BR") }, I.key))
      ] }, `${v.label}-${n}`)) })
    ] }) }) : /* @__PURE__ */ t("div", { className: "th-chart-visual", children: [
      i.length === 0 ? /* @__PURE__ */ e("p", { className: "th-ad-empty", children: "Ainda não há dados para exibir." }) : a === "donut" ? /* @__PURE__ */ t("div", { className: "th-donut", children: [
        /* @__PURE__ */ t("svg", { viewBox: "0 0 240 240", role: "img", "aria-label": `${l}, total ${j}`, children: [
          /* @__PURE__ */ e("circle", { cx: "120", cy: "120", r: "86", fill: "none", stroke: "var(--th-border)", strokeWidth: "30" }),
          i.map((v, n) => {
            const I = Math.max(0, v.value) / Math.max(j, 1), M = I * 540.35, K = -q * 540.35;
            return q += I, /* @__PURE__ */ e("circle", { cx: "120", cy: "120", r: "86", fill: "none", stroke: `var(--th-chart-${n % 6 + 1}, var(--th-action))`, strokeWidth: m === n ? 37 : 30, strokeDasharray: `${M} ${540.35 - M}`, strokeDashoffset: K, transform: "rotate(-90 120 120)", tabIndex: 0, role: "img", "aria-label": `${v.label}: ${v.value}`, onFocus: () => c(n), onMouseEnter: () => c(n), onBlur: () => c(null), onMouseLeave: () => c(null), children: /* @__PURE__ */ t("title", { children: [
              v.label,
              ": ",
              v.value
            ] }) }, n);
          }),
          /* @__PURE__ */ e("text", { x: "120", y: "117", textAnchor: "middle", className: "th-donut-total", children: j.toLocaleString("pt-BR") }),
          /* @__PURE__ */ e("text", { x: "120", y: "140", textAnchor: "middle", className: "th-donut-label", children: "Total" })
        ] }),
        /* @__PURE__ */ e("ul", { children: i.map((v, n) => /* @__PURE__ */ t("li", { children: [
          /* @__PURE__ */ e("span", { style: { background: `var(--th-chart-${n % 6 + 1},var(--th-action))` } }),
          v.label,
          /* @__PURE__ */ e("strong", { children: v.value.toLocaleString("pt-BR") })
        ] }, n)) })
      ] }) : a === "distribution" ? /* @__PURE__ */ e("div", { className: "th-distribution", children: i.map((v, n) => /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("span", { children: v.label }),
        /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("span", { style: { width: `${Math.max(0, v.value) / d * 100}%` } }) }),
        /* @__PURE__ */ e("strong", { children: v.value.toLocaleString("pt-BR") })
      ] }, n)) }) : /* @__PURE__ */ t("svg", { className: "th-chart-svg", viewBox: `0 0 ${$} ${z}`, role: "img", "aria-label": l, children: [
        [0, 1, 2, 3, 4].map((v) => /* @__PURE__ */ t("g", { children: [
          /* @__PURE__ */ e("line", { x1: y, x2: $ - x, y1: w + r * v / 4, y2: w + r * v / 4, stroke: "var(--th-border)", strokeDasharray: "3 5" }),
          /* @__PURE__ */ e("text", { x: y - 9, y: w + r * v / 4 + 4, textAnchor: "end", className: "th-chart-label", children: Math.round(d * (1 - v / 4)).toLocaleString("pt-BR", { notation: "compact" }) })
        ] }, v)),
        (a === "line" || a === "area") && /* @__PURE__ */ t(de, { children: [
          a === "area" && /* @__PURE__ */ e("polygon", { points: `${L(0)},${F(0)} ${B("value")} ${L(i.length - 1)},${F(0)}`, fill: "var(--th-brand-soft)" }),
          /* @__PURE__ */ e("polyline", { points: B("value"), fill: "none", stroke: "var(--th-action)", strokeWidth: "3", strokeLinejoin: "round" }),
          g && !f && /* @__PURE__ */ e("polyline", { points: B(g), fill: "none", stroke: "var(--th-accent)", strokeWidth: "2", strokeDasharray: "5 5" })
        ] }),
        i.map((v, n) => /* @__PURE__ */ t("g", { tabIndex: 0, role: "img", "aria-label": `${v.label}: ${v.value}${g ? `, ${N[1].label}: ${v[g] ?? 0}` : ""}`, onFocus: () => c(n), onBlur: () => c(null), onMouseEnter: () => c(n), onMouseLeave: () => c(null), children: [
          m === n && /* @__PURE__ */ e("rect", { x: y + n * C, y: w, width: C, height: r, fill: "var(--th-brand-soft)", opacity: ".45" }),
          a === "bar" || a === "stacked" ? /* @__PURE__ */ t(de, { children: [
            /* @__PURE__ */ e("rect", { x: L(n) - C * 0.28, y: F(v.value), width: C * 0.56, height: Math.max(0, r - (F(v.value) - w)), rx: "4", fill: "var(--th-action)" }),
            a === "stacked" && g && !f && /* @__PURE__ */ e("rect", { x: L(n) - C * 0.28, y: F(v.value + Number(v[g] ?? 0)), width: C * 0.56, height: Math.max(0, Number(v[g] ?? 0) / d * r), rx: "3", fill: "var(--th-accent)" })
          ] }) : /* @__PURE__ */ e("circle", { cx: L(n), cy: F(v.value), r: m === n ? 5 : 3, fill: "var(--th-action)", stroke: "var(--th-surface)", strokeWidth: "2" }),
          /* @__PURE__ */ e("text", { x: L(n), y: z - 10, textAnchor: "middle", className: "th-chart-label", children: v.label }),
          /* @__PURE__ */ t("title", { children: [
            v.label,
            ": ",
            v.value
          ] })
        ] }, n))
      ] }),
      m !== null && i[m] && a !== "donut" && /* @__PURE__ */ t("div", { className: "th-chart-tooltip", role: "status", children: [
        i[m].label,
        ": ",
        /* @__PURE__ */ e("strong", { children: i[m].value.toLocaleString("pt-BR") })
      ] })
    ] }),
    a !== "donut" && /* @__PURE__ */ t("div", { className: "th-chart-legend", children: [
      /* @__PURE__ */ t("span", { children: [
        /* @__PURE__ */ e("i", {}),
        N[0].label
      ] }),
      g && /* @__PURE__ */ t("button", { type: "button", "aria-pressed": !f, onClick: () => p(!f), className: f ? "th-chart-hidden" : "", children: [
        /* @__PURE__ */ e("i", {}),
        N[1].label
      ] })
    ] })
  ] });
}
const O = (a) => `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
function nt({ events: a, onChange: i, initialDate: l = "2026-12-12" }) {
  const u = fe(), [s, m] = Z(a, [], i), [c, f] = k(/* @__PURE__ */ new Date(l + "T12:00:00")), [p, b] = k("month"), [h, N] = k(null), [g, d] = k(""), y = O(new Date(c.getFullYear(), c.getMonth(), 1)), x = O(new Date(c.getFullYear(), c.getMonth() + 1, 0)), w = new Date(c.getFullYear(), c.getMonth(), 1);
  w.setDate(w.getDate() - (w.getDay() + 6) % 7);
  const E = new Date(c);
  E.setDate(E.getDate() - (E.getDay() + 6) % 7);
  const $ = Array.from({ length: p === "month" ? 42 : 7 }, (r, C) => {
    const L = new Date(p === "month" ? w : E);
    return L.setDate(L.getDate() + C), L;
  }), z = (r) => {
    const C = new Date(c);
    p !== "week" ? C.setMonth(C.getMonth() + r, 1) : C.setDate(C.getDate() + r * 7), f(C);
  }, T = (r) => N({ ...r });
  return /* @__PURE__ */ t("section", { className: "th-calendar", children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e(S, { "aria-label": "Período anterior", onClick: () => z(-1), children: /* @__PURE__ */ e(ce, { size: 16 }) }),
        /* @__PURE__ */ e("strong", { children: c.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }) }),
        /* @__PURE__ */ e(S, { "aria-label": "Próximo período", onClick: () => z(1), children: /* @__PURE__ */ e(_, { size: 16 }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e("label", { className: "th-ad-sr", htmlFor: u, children: "Visualização" }),
        /* @__PURE__ */ t("select", { id: u, value: p, onChange: (r) => b(r.target.value), children: [
          /* @__PURE__ */ e("option", { value: "month", children: "Mês" }),
          /* @__PURE__ */ e("option", { value: "week", children: "Semana" }),
          /* @__PURE__ */ e("option", { value: "agenda", children: "Agenda" })
        ] }),
        /* @__PURE__ */ t(S, { className: "th-ad-btn-primary", onClick: () => T({ id: crypto.randomUUID(), title: "", date: O(c), time: "09:00" }), children: [
          /* @__PURE__ */ e(ae, { size: 15 }),
          "Evento"
        ] })
      ] })
    ] }),
    h && /* @__PURE__ */ t("form", { className: "th-ad-inline-form", onSubmit: (r) => {
      if (r.preventDefault(), !h.title.trim()) {
        d("Preencha o título do evento.");
        return;
      }
      if ((h.endDate || h.endTime) && `${h.endDate ?? h.date}T${h.endTime ?? h.time ?? "23:59"}` < `${h.date}T${h.time ?? "00:00"}`) {
        d("O término precisa ser posterior ou igual ao início.");
        return;
      }
      const C = { ...h, title: h.title.trim() };
      m(s.some((L) => L.id === h.id) ? s.map((L) => L.id === h.id ? C : L) : [...s, C]), N(null), d("Evento salvo nesta demonstração.");
    }, children: [
      /* @__PURE__ */ t("label", { children: [
        "Título",
        /* @__PURE__ */ e("input", { required: !0, autoFocus: !0, value: h.title, onChange: (r) => N({ ...h, title: r.target.value }) })
      ] }),
      /* @__PURE__ */ t("label", { children: [
        "Data de início",
        /* @__PURE__ */ e("input", { required: !0, type: "date", value: h.date, onChange: (r) => N({ ...h, date: r.target.value }) })
      ] }),
      /* @__PURE__ */ t("label", { children: [
        "Horário de início",
        /* @__PURE__ */ e("input", { type: "time", value: h.time ?? "", onChange: (r) => N({ ...h, time: r.target.value }) })
      ] }),
      /* @__PURE__ */ t("label", { children: [
        "Data de término",
        /* @__PURE__ */ e("input", { type: "date", min: h.date, value: h.endDate ?? h.date, onChange: (r) => N({ ...h, endDate: r.target.value }) })
      ] }),
      /* @__PURE__ */ t("label", { children: [
        "Horário de término",
        /* @__PURE__ */ e("input", { type: "time", value: h.endTime ?? "", onChange: (r) => N({ ...h, endTime: r.target.value }) })
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e("button", { className: "th-ad-btn th-ad-btn-primary", type: "submit", children: "Salvar evento" }),
        /* @__PURE__ */ e(S, { onClick: () => N(null), children: "Cancelar" }),
        s.some((r) => r.id === h.id) && /* @__PURE__ */ e(S, { "aria-label": "Excluir evento", onClick: () => {
          m(s.filter((r) => r.id !== h.id)), N(null), d("Evento excluído.");
        }, children: /* @__PURE__ */ e(le, { size: 16 }) })
      ] })
    ] }),
    p === "agenda" ? /* @__PURE__ */ t("ul", { className: "th-agenda", children: [
      s.filter((r) => r.date <= x && (r.endDate ?? r.date) >= y).sort((r, C) => (r.date + (r.time ?? "")).localeCompare(C.date + (C.time ?? ""))).map((r) => /* @__PURE__ */ t("li", { children: [
        /* @__PURE__ */ e("time", { children: (/* @__PURE__ */ new Date(r.date + "T12:00:00")).toLocaleDateString("pt-BR", { day: "numeric", month: "short" }) }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => T(r), children: [
          /* @__PURE__ */ e("strong", { children: r.title }),
          /* @__PURE__ */ e("span", { children: r.time ? `${r.time}${r.endTime ? " até " + r.endTime : ""}` : "Dia inteiro" })
        ] })
      ] }, r.id)),
      !s.some((r) => r.date <= x && (r.endDate ?? r.date) >= y) && /* @__PURE__ */ e("li", { children: "Nenhum evento neste mês. Crie o primeiro acima." })
    ] }) : /* @__PURE__ */ t("div", { className: `th-calendar-grid ${p === "week" ? "th-calendar-week" : ""}`, children: [
      /* @__PURE__ */ e("div", { className: "th-calendar-weekdays", children: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((r) => /* @__PURE__ */ e("span", { children: r }, r)) }),
      /* @__PURE__ */ e("div", { className: "th-calendar-days", children: $.map((r) => /* @__PURE__ */ t("div", { className: `th-calendar-day ${r.getMonth() !== c.getMonth() ? "th-calendar-outside" : ""} ${O(r) === O(/* @__PURE__ */ new Date()) ? "th-calendar-today" : ""}`, children: [
        /* @__PURE__ */ e("button", { type: "button", className: "th-calendar-date", "aria-label": `Criar evento em ${r.toLocaleDateString("pt-BR")}`, onClick: () => T({ id: crypto.randomUUID(), title: "", date: O(r), time: "09:00" }), children: r.getDate() }),
        s.filter((C) => C.date <= O(r) && (C.endDate ?? C.date) >= O(r)).map((C) => /* @__PURE__ */ t("button", { type: "button", className: "th-calendar-event", style: C.color ? { borderLeft: `3px solid ${C.color}` } : void 0, onClick: () => T(C), title: `${C.time ?? ""} ${C.title}`, children: [
          C.time && /* @__PURE__ */ e("small", { children: C.time }),
          C.title
        ] }, C.id))
      ] }, O(r))) })
    ] }),
    /* @__PURE__ */ e("p", { role: "status", className: "th-ad-status", children: g })
  ] });
}
function lt({ columns: a = [{ id: "todo", title: "A fazer" }, { id: "doing", title: "Em andamento" }, { id: "done", title: "Concluído" }], cards: i, onChange: l }) {
  const [u, s] = Z(i, [], l), [m, c] = k(""), [f, p] = k(""), [b, h] = k(""), N = (g, d) => {
    const y = a.find((x) => x.id === d);
    if (y?.limit && u.filter((x) => x.columnId === d && x.id !== g).length >= y.limit) {
      c(`A coluna ${y.title} atingiu o limite de ${y.limit} itens.`);
      return;
    }
    s(u.map((x) => x.id === g ? { ...x, columnId: d } : x)), c(`Card movido para ${y?.title}.`);
  };
  return /* @__PURE__ */ t("section", { className: "th-kanban", children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: "Fluxo de trabalho" }),
      /* @__PURE__ */ t("form", { className: "th-ad-actions", onSubmit: (g) => {
        if (g.preventDefault(), !(!f.trim() || !a.length)) {
          if (a[0].limit && u.filter((d) => d.columnId === a[0].id).length >= a[0].limit) {
            c("A primeira coluna atingiu o limite de itens.");
            return;
          }
          s([...u, { id: crypto.randomUUID(), title: f.trim(), columnId: a[0].id }]), p(""), c("Card criado.");
        }
      }, children: [
        /* @__PURE__ */ e("input", { "aria-label": "Título do novo card", placeholder: "Novo card…", required: !0, value: f, onChange: (g) => p(g.target.value) }),
        /* @__PURE__ */ t("button", { type: "submit", className: "th-ad-btn", children: [
          /* @__PURE__ */ e(ae, { size: 16 }),
          "Adicionar"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-kanban-columns", children: a.map((g) => /* @__PURE__ */ t("section", { className: "th-kanban-column", "aria-label": g.title, onDragOver: (d) => d.preventDefault(), onDrop: (d) => {
      d.preventDefault(), N(d.dataTransfer.getData("text/plain"), g.id);
    }, children: [
      /* @__PURE__ */ t("header", { children: [
        /* @__PURE__ */ e("strong", { children: g.title }),
        /* @__PURE__ */ t("span", { children: [
          u.filter((d) => d.columnId === g.id).length,
          g.limit ? ` / ${g.limit}` : ""
        ] })
      ] }),
      u.filter((d) => d.columnId === g.id).map((d) => /* @__PURE__ */ t("article", { className: "th-kanban-card", draggable: !0, onDragStart: (y) => y.dataTransfer.setData("text/plain", d.id), children: [
        d.tag && /* @__PURE__ */ e("span", { className: "th-ad-tag", children: d.tag }),
        b === d.id ? /* @__PURE__ */ e("input", { "aria-label": "Editar título do card", value: d.title, onChange: (y) => s(u.map((x) => x.id === d.id ? { ...x, title: y.target.value } : x)), onBlur: () => h(""), onKeyDown: (y) => {
          (y.key === "Enter" || y.key === "Escape") && h("");
        }, autoFocus: !0 }) : /* @__PURE__ */ t("button", { className: "th-kanban-card-title", type: "button", onClick: () => h(d.id), children: [
          d.title,
          /* @__PURE__ */ e(ye, { size: 12 })
        ] }),
        d.description && /* @__PURE__ */ e("p", { children: d.description }),
        /* @__PURE__ */ t("footer", { children: [
          d.assignee && /* @__PURE__ */ e("span", { className: "th-kanban-person", title: d.assignee, children: d.assignee.split(" ").map((y) => y[0]).slice(0, 2).join("") }),
          /* @__PURE__ */ e("select", { "aria-label": `Mover ${d.title} para`, value: d.columnId, onChange: (y) => N(d.id, y.target.value), children: a.map((y) => /* @__PURE__ */ e("option", { value: y.id, children: y.title }, y.id)) }),
          /* @__PURE__ */ e(S, { "aria-label": `Excluir ${d.title}`, onClick: () => {
            s(u.filter((y) => y.id !== d.id)), c("Card excluído.");
          }, children: /* @__PURE__ */ e(le, { size: 13 }) })
        ] })
      ] }, d.id)),
      !u.some((d) => d.columnId === g.id) && /* @__PURE__ */ e("div", { className: "th-kanban-drop", children: "Arraste um card para cá ou use o seletor de coluna." })
    ] }, g.id)) }),
    /* @__PURE__ */ e("p", { className: "th-ad-status", role: "status", children: m })
  ] });
}
function xe({ name: a, value: i, search: l, depth: u = 0 }) {
  return l && !`${a} ${JSON.stringify(i)}`.toLowerCase().includes(l.toLowerCase()) ? null : i !== null && typeof i == "object" ? /* @__PURE__ */ t("details", { className: "th-json-branch", open: !!l || u < 1, children: [
    /* @__PURE__ */ t("summary", { children: [
      /* @__PURE__ */ e("span", { children: a }),
      /* @__PURE__ */ e("small", { children: Array.isArray(i) ? `[${i.length}]` : `{${Object.keys(i).length}}` })
    ] }),
    /* @__PURE__ */ e("div", { children: Object.entries(i).map(([m, c]) => /* @__PURE__ */ e(xe, { name: m, value: c, search: l, depth: u + 1 }, m)) })
  ] }) : /* @__PURE__ */ t("div", { className: "th-json-leaf", children: [
    /* @__PURE__ */ t("span", { children: [
      a,
      ":"
    ] }),
    /* @__PURE__ */ e("code", { "data-type": typeof i, children: JSON.stringify(i) })
  ] });
}
function rt({ value: a, title: i = "Resposta JSON" }) {
  const [l, u] = k(""), [s, m] = k(!1);
  return /* @__PURE__ */ t("section", { className: "th-json-viewer", children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: i }),
      /* @__PURE__ */ t(S, { onClick: async () => {
        try {
          await Se(JSON.stringify(a, null, 2)), m(!0), setTimeout(() => m(!1), 1800);
        } catch {
          m(!1);
        }
      }, children: [
        s ? /* @__PURE__ */ e(he, { size: 15 }) : /* @__PURE__ */ e(be, { size: 15 }),
        " ",
        s ? "Copiado" : "Copiar"
      ] })
    ] }),
    /* @__PURE__ */ t("label", { className: "th-ad-search", children: [
      /* @__PURE__ */ e(ie, { size: 15 }),
      /* @__PURE__ */ e("span", { className: "th-ad-sr", children: "Buscar no JSON" }),
      /* @__PURE__ */ e("input", { value: l, onChange: (c) => u(c.target.value), placeholder: "Buscar chave ou valor…" })
    ] }),
    /* @__PURE__ */ t("div", { className: "th-json-content", children: [
      /* @__PURE__ */ e(xe, { name: "root", value: a, search: l }),
      l && !JSON.stringify(a).toLowerCase().includes(l.toLowerCase()) && /* @__PURE__ */ e("p", { children: "Nenhum resultado." })
    ] })
  ] });
}
function Be(a) {
  return a.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:const|let|function|return|import|from|export|async|await|true|false|null|undefined|if|else|new|class)\b|\b\d+(?:\.\d+)?\b|\/\/[^\n]*)/g).map((l, u) => /* @__PURE__ */ e("span", { className: /^['"]/.test(l) ? "th-code-string" : /^\d/.test(l) ? "th-code-number" : /^(const|let|function|return|import|from|export|async|await|true|false|null|undefined|if|else|new|class)$/.test(l) ? "th-code-keyword" : l.startsWith("//") ? "th-code-comment" : void 0, children: l }, u));
}
function Re({ code: a, language: i = "typescript", title: l, wrap: u = !1 }) {
  const [s, m] = k(!1), [c, f] = k(u), [p, b] = k("");
  return /* @__PURE__ */ t("section", { className: "th-code-block", children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("span", { children: l ?? i }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e(S, { "aria-pressed": c, onClick: () => f(!c), children: "Quebrar linhas" }),
        /* @__PURE__ */ t(S, { onClick: async () => {
          try {
            await Se(a), m(!0), b(""), setTimeout(() => m(!1), 1800);
          } catch {
            b("Selecione o código para copiar.");
          }
        }, children: [
          s ? /* @__PURE__ */ e(he, { size: 14 }) : /* @__PURE__ */ e(be, { size: 14 }),
          " ",
          s ? "Copiado" : "Copiar"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("pre", { style: { whiteSpace: c ? "pre-wrap" : "pre" }, children: /* @__PURE__ */ e("code", { children: Be(a) }) }),
    p && /* @__PURE__ */ e("p", { role: "status", children: p })
  ] });
}
function $e({ src: a, alt: i, caption: l, aspectRatio: u = "16/9", className: s = "", ...m }) {
  const [c, f] = k(!1);
  return ne(() => f(!1), [a]), /* @__PURE__ */ t("figure", { className: `th-image ${s}`, children: [
    c || !a ? /* @__PURE__ */ t("div", { className: "th-image-fallback", style: { aspectRatio: u }, role: "img", "aria-label": i || "Imagem indisponível", children: [
      /* @__PURE__ */ e(Ce, { size: 28 }),
      /* @__PURE__ */ e("span", { children: i || "Imagem indisponível" })
    ] }) : /* @__PURE__ */ e("img", { ...m, src: a, alt: i ?? "", loading: m.loading ?? "lazy", style: { aspectRatio: u, ...m.style }, onError: () => f(!0) }),
    " ",
    l && /* @__PURE__ */ e("figcaption", { children: l })
  ] });
}
function ot({ slides: a, children: i, label: l = "Galeria" }) {
  const [u, s] = k(0), m = a ? a.map((p, b) => /* @__PURE__ */ e($e, { ...p }, b)) : ve.Children.toArray(i), c = m.length, f = (p) => s((u + p + Math.max(c, 1)) % Math.max(c, 1));
  return /* @__PURE__ */ t("section", { className: "th-carousel", "aria-roledescription": "carrossel", "aria-label": l, onKeyDown: (p) => {
    p.key === "ArrowRight" && (p.preventDefault(), f(1)), p.key === "ArrowLeft" && (p.preventDefault(), f(-1));
  }, children: [
    /* @__PURE__ */ e("div", { className: "th-carousel-stage", "aria-live": "polite", "aria-atomic": "true", children: m[u] ?? /* @__PURE__ */ e("p", { children: "Nenhum item." }) }),
    /* @__PURE__ */ t("div", { className: "th-carousel-controls", children: [
      /* @__PURE__ */ e(S, { "aria-label": "Item anterior", onClick: () => f(-1), disabled: c < 2, children: /* @__PURE__ */ e(ce, { size: 17 }) }),
      /* @__PURE__ */ e("div", { children: m.map((p, b) => /* @__PURE__ */ e("button", { type: "button", "aria-label": `Ver item ${b + 1}`, "aria-current": u === b ? "true" : void 0, onClick: () => s(b) }, b)) }),
      /* @__PURE__ */ t("span", { children: [
        c ? u + 1 : 0,
        " de ",
        c
      ] }),
      /* @__PURE__ */ e(S, { "aria-label": "Próximo item", onClick: () => f(1), disabled: c < 2, children: /* @__PURE__ */ e(_, { size: 17 }) })
    ] })
  ] });
}
function Te({ src: a = "/demo-video.webm", poster: i, caption: l, tracks: u = [] }) {
  return /* @__PURE__ */ t("figure", { className: "th-video-player", children: [
    /* @__PURE__ */ t("video", { controls: !0, preload: "metadata", src: a, poster: i, "aria-label": l ?? "Reprodutor de vídeo", children: [
      u.map((s, m) => /* @__PURE__ */ e("track", { kind: "captions", ...s, default: m === 0 }, s.src)),
      "Seu navegador não suporta vídeo."
    ] }),
    l && /* @__PURE__ */ e("figcaption", { children: l }),
    /* @__PURE__ */ e("a", { href: a, download: !0, children: "Baixar vídeo" })
  ] });
}
function Ue({ src: a = "/demo-audio.wav", title: i = "Áudio demonstrativo", transcript: l }) {
  return /* @__PURE__ */ t("section", { className: "th-audio-player", children: [
    /* @__PURE__ */ e("div", { className: "th-audio-art", "aria-hidden": "true", children: [16, 28, 20, 38, 25, 42, 18, 32, 24].map((u, s) => /* @__PURE__ */ e("i", { style: { height: u } }, s)) }),
    /* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ e("strong", { children: i }),
      /* @__PURE__ */ e("audio", { controls: !0, src: a, preload: "metadata", "aria-label": i, children: "Seu navegador não suporta áudio." }),
      l && /* @__PURE__ */ t("details", { children: [
        /* @__PURE__ */ e("summary", { children: "Ver transcrição" }),
        /* @__PURE__ */ e("p", { children: l })
      ] })
    ] })
  ] });
}
const Pe = G(() => import("./chunks/advanced-pdf-CRzHUStd.js").then((a) => ({ default: a.PDFViewerImpl })));
function Oe(a) {
  return /* @__PURE__ */ e(X, { fallback: /* @__PURE__ */ e(ee, {}), children: /* @__PURE__ */ e(Pe, { ...a }) });
}
const je = G(() => import("./chunks/advanced-editors-glBa4mb5.js").then((a) => ({ default: a.RichTextEditorImpl }))), qe = G(() => import("./chunks/advanced-editors-glBa4mb5.js").then((a) => ({ default: a.CodeEditorImpl }))), Ve = G(() => import("./chunks/advanced-editors-glBa4mb5.js").then((a) => ({ default: a.MarkdownEditorImpl })));
function st(a) {
  return /* @__PURE__ */ e(X, { fallback: /* @__PURE__ */ e(ee, {}), children: /* @__PURE__ */ e(je, { ...a }) });
}
function dt(a) {
  return /* @__PURE__ */ e(X, { fallback: /* @__PURE__ */ e(ee, {}), children: /* @__PURE__ */ e(qe, { ...a }) });
}
function ct(a) {
  return /* @__PURE__ */ e(X, { fallback: /* @__PURE__ */ e(ee, {}), children: /* @__PURE__ */ e(Ve, { ...a }) });
}
function ht({ before: a, after: i, mode: l = "split" }) {
  const [u, s] = k(l), m = a.split(`
`), c = i.split(`
`), f = Array.from({ length: Math.max(m.length, c.length) }, (p, b) => ({ old: m[b], next: c[b], changed: m[b] !== c[b] }));
  return /* @__PURE__ */ t("section", { className: "th-diff", children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: "Comparação de versões" }),
      /* @__PURE__ */ t("label", { className: "th-ad-actions", children: [
        "Visualização",
        /* @__PURE__ */ t("select", { value: u, onChange: (p) => s(p.target.value), children: [
          /* @__PURE__ */ e("option", { value: "split", children: "Lado a lado" }),
          /* @__PURE__ */ e("option", { value: "unified", children: "Unificada" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: `th-diff-lines th-diff-${u}`, children: u === "split" ? /* @__PURE__ */ t(de, { children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("h4", { children: "Anterior" }),
        f.map((p, b) => /* @__PURE__ */ t("div", { className: p.changed ? "th-diff-removed" : "", children: [
          /* @__PURE__ */ e("span", { children: p.old === void 0 ? "" : b + 1 }),
          /* @__PURE__ */ e("code", { children: p.old ?? " " })
        ] }, b))
      ] }),
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("h4", { children: "Atual" }),
        f.map((p, b) => /* @__PURE__ */ t("div", { className: p.changed ? "th-diff-added" : "", children: [
          /* @__PURE__ */ e("span", { children: p.next === void 0 ? "" : b + 1 }),
          /* @__PURE__ */ e("code", { children: p.next ?? " " })
        ] }, b))
      ] })
    ] }) : /* @__PURE__ */ e("div", { children: f.flatMap((p, b) => p.changed ? [p.old !== void 0 && /* @__PURE__ */ t("div", { className: "th-diff-removed", children: [
      /* @__PURE__ */ e("span", { children: "−" }),
      /* @__PURE__ */ e("code", { children: p.old })
    ] }, `a${b}`), p.next !== void 0 && /* @__PURE__ */ t("div", { className: "th-diff-added", children: [
      /* @__PURE__ */ e("span", { children: "+" }),
      /* @__PURE__ */ e("code", { children: p.next })
    ] }, `b${b}`)] : [/* @__PURE__ */ t("div", { children: [
      /* @__PURE__ */ e("span", { children: b + 1 }),
      /* @__PURE__ */ e("code", { children: p.old })
    ] }, b)]) }) }),
    /* @__PURE__ */ e("p", { className: "th-ad-note", children: "Comparação por posição de linha. Indicadores + e − identificam alterações." })
  ] });
}
const We = [{ key: "name", label: "Nome" }, { key: "email", label: "E-mail" }, { key: "status", label: "Status" }, { key: "score", label: "Pontuação", type: "number" }], Je = { id: "root", condition: "and", rules: [{ id: "rule1", field: "status", operator: "equals", value: "Ativo" }] };
function Ke(a, i) {
  const l = (s) => typeof s == "string" && /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(s) ? Date.parse(s) : Number(s), u = a.rules.map((s) => {
    if ("rules" in s) return Ke(s, i);
    const m = i[s.field], c = String(m ?? "").toLocaleLowerCase(), f = s.value.toLocaleLowerCase();
    switch (s.operator) {
      case "contains":
        return c.includes(f);
      case "equals":
        return c === f;
      case "notEquals":
        return c !== f;
      case "greater":
        return l(m) > l(s.value);
      case "less":
        return l(m) < l(s.value);
      case "empty":
        return m == null || m === "";
    }
  });
  return a.condition === "and" ? u.every(Boolean) : u.some(Boolean);
}
function ut({ value: a, onChange: i, fields: l = We, onApply: u }) {
  const [s, m] = Z(a, Je, i), [c, f] = k(!1), [p, b] = k(""), h = () => ({ id: crypto.randomUUID(), field: l[0]?.key ?? "", operator: "contains", value: "" });
  function N(d, y, x = 0) {
    return /* @__PURE__ */ t("div", { className: "th-filter-group", children: [
      /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
        /* @__PURE__ */ t("label", { className: "th-ad-actions", children: [
          "Corresponder a",
          /* @__PURE__ */ t("select", { value: d.condition, onChange: (w) => y({ ...d, condition: w.target.value }), children: [
            /* @__PURE__ */ e("option", { value: "and", children: "Todas as condições (E)" }),
            /* @__PURE__ */ e("option", { value: "or", children: "Qualquer condição (OU)" })
          ] })
        ] }),
        /* @__PURE__ */ t("span", { className: "th-ad-muted", children: [
          d.rules.length,
          " condições"
        ] })
      ] }),
      d.rules.map((w, E) => /* @__PURE__ */ t("div", { className: "th-filter-rule-wrap", children: [
        "rules" in w ? N(w, ($) => y({ ...d, rules: d.rules.map((z) => z.id === w.id ? $ : z) }), x + 1) : /* @__PURE__ */ t("div", { className: "th-filter-rule", children: [
          /* @__PURE__ */ e("span", { className: "th-filter-join", children: E === 0 ? "Onde" : d.condition === "and" ? "E" : "OU" }),
          /* @__PURE__ */ e("select", { "aria-label": `Campo da condição ${E + 1}`, value: w.field, onChange: ($) => y({ ...d, rules: d.rules.map((z) => z.id === w.id ? { ...w, field: $.target.value } : z) }), children: l.map(($) => /* @__PURE__ */ e("option", { value: $.key, children: $.label }, $.key)) }),
          /* @__PURE__ */ t("select", { "aria-label": `Operador da condição ${E + 1}`, value: w.operator, onChange: ($) => y({ ...d, rules: d.rules.map((z) => z.id === w.id ? { ...w, operator: $.target.value } : z) }), children: [
            /* @__PURE__ */ e("option", { value: "contains", children: "Contém" }),
            /* @__PURE__ */ e("option", { value: "equals", children: "É igual a" }),
            /* @__PURE__ */ e("option", { value: "notEquals", children: "É diferente de" }),
            /* @__PURE__ */ e("option", { value: "greater", children: "É maior que" }),
            /* @__PURE__ */ e("option", { value: "less", children: "É menor que" }),
            /* @__PURE__ */ e("option", { value: "empty", children: "Está vazio" })
          ] }),
          w.operator !== "empty" && /* @__PURE__ */ e("input", { "aria-label": `Valor da condição ${E + 1}`, type: l.find(($) => $.key === w.field)?.type === "number" ? "number" : l.find(($) => $.key === w.field)?.type === "date" ? "date" : "text", placeholder: "Valor", value: w.value, onChange: ($) => y({ ...d, rules: d.rules.map((z) => z.id === w.id ? { ...w, value: $.target.value } : z) }) })
        ] }),
        /* @__PURE__ */ e(S, { "aria-label": `Remover condição ${E + 1}`, onClick: () => y({ ...d, rules: d.rules.filter(($) => $.id !== w.id) }), children: /* @__PURE__ */ e(le, { size: 15 }) })
      ] }, w.id)),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ t(S, { onClick: () => y({ ...d, rules: [...d.rules, h()] }), children: [
          /* @__PURE__ */ e(ae, { size: 14 }),
          "Condição"
        ] }),
        x < 3 && /* @__PURE__ */ t(S, { onClick: () => y({ ...d, rules: [...d.rules, { id: crypto.randomUUID(), condition: "or", rules: [h()] }] }), children: [
          /* @__PURE__ */ e(ae, { size: 14 }),
          "Grupo"
        ] })
      ] })
    ] });
  }
  const g = (d) => d.rules.length > 0 && d.rules.every((y) => "rules" in y ? g(y) : !!y.field && (y.operator === "empty" || y.value.trim().length > 0));
  return /* @__PURE__ */ t("section", { className: "th-filter-builder", children: [
    N(s, m),
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e(S, { onClick: () => f(!c), children: c ? "Ocultar configuração" : "Ver configuração JSON" }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ t(S, { onClick: () => we("filtros.json", JSON.stringify(s, null, 2)), children: [
          /* @__PURE__ */ e(ue, { size: 15 }),
          "Exportar"
        ] }),
        /* @__PURE__ */ e(S, { className: "th-ad-btn-primary", onClick: () => {
          if (!g(s)) {
            b("Preencha todos os valores e inclua pelo menos uma condição em cada grupo.");
            return;
          }
          u?.(s), b("Filtros aplicados. A configuração está pronta para uso.");
        }, children: "Aplicar filtros" })
      ] })
    ] }),
    c && /* @__PURE__ */ e(Re, { code: JSON.stringify(s, null, 2), language: "json" }),
    /* @__PURE__ */ e("p", { className: "th-ad-status", role: "status", children: p })
  ] });
}
const He = G(() => import("./chunks/advanced-workflow-DuBnR5Xg.js").then((a) => ({ default: a.WorkflowCanvasImpl })));
function mt(a) {
  return /* @__PURE__ */ e(X, { fallback: /* @__PURE__ */ e(ee, {}), children: /* @__PURE__ */ e(He, { ...a }) });
}
function pt({ left: a, right: i, initialSize: l = 35, minSize: u = 20, maxSize: s = 80 }) {
  const [m, c] = k(l), f = Y(null), [p, b] = k(!1), h = (N) => Math.min(s, Math.max(u, N));
  return /* @__PURE__ */ t("div", { className: "th-resizable", ref: f, style: { "--th-panel-size": `${m}%` }, children: [
    /* @__PURE__ */ e("div", { className: "th-resizable-left", children: a }),
    /* @__PURE__ */ e("div", { role: "separator", tabIndex: 0, "aria-label": "Redimensionar painéis", "aria-orientation": "vertical", "aria-valuenow": Math.round(m), "aria-valuemin": u, "aria-valuemax": s, onPointerDown: (N) => {
      b(!0), N.currentTarget.setPointerCapture(N.pointerId);
    }, onPointerMove: (N) => {
      if (!p || !f.current) return;
      const g = f.current.getBoundingClientRect();
      c(h((N.clientX - g.left) / g.width * 100));
    }, onPointerUp: () => b(!1), onPointerCancel: () => b(!1), onKeyDown: (N) => {
      ["ArrowLeft", "ArrowRight", "Home", "End"].includes(N.key) && (N.preventDefault(), c(N.key === "Home" ? u : N.key === "End" ? s : h(m + (N.key === "ArrowRight" ? 2 : -2))));
    }, children: /* @__PURE__ */ e("span", {}) }),
    /* @__PURE__ */ e("div", { className: "th-resizable-right", children: i })
  ] });
}
const Qe = [{ id: "folder1", name: "Campanhas", kind: "folder", parentId: null }, { id: "folder2", name: "Identidade visual", kind: "folder", parentId: null }, { id: "file1", name: "Relatório de resultados.pdf", kind: "document", size: 248e3, url: "/demo.pdf", modified: "12 dez 2026" }, { id: "file2", name: "Boas-vindas.wav", kind: "audio", size: 176e3, url: "/demo-audio.wav", parentId: "folder1" }];
function gt({ items: a, onChange: i }) {
  const [l, u] = Z(a, Qe, i), [s, m] = k(null), [c, f] = k(""), [p, b] = k("grid"), [h, N] = k([]), [g, d] = k(null), [y, x] = k(""), [w, E] = k(!1), [$, z] = k(""), T = Y([]), r = Y(null);
  ne(() => () => T.current.forEach((n) => URL.revokeObjectURL(n)), []);
  const C = l.filter((n) => c ? n.name.toLowerCase().includes(c.toLowerCase()) : (n.parentId ?? null) === s), L = [];
  let F = l.find((n) => n.id === s);
  const B = /* @__PURE__ */ new Set();
  for (; F && !B.has(F.id); )
    B.add(F.id), L.unshift(F), F = l.find((n) => n.id === F?.parentId);
  const j = (n) => {
    if (!n) return;
    const I = Array.from(n).map((M) => {
      const K = URL.createObjectURL(M);
      return T.current.push(K), { id: crypto.randomUUID(), name: M.name, parentId: s, size: M.size, modified: "Agora", url: K, kind: M.type.startsWith("image/") ? "image" : M.type.startsWith("video/") ? "video" : M.type.startsWith("audio/") ? "audio" : "document" };
    });
    u([...l, ...I]), z(`${I.length} arquivo(s) adicionado(s) localmente.`);
  }, q = () => {
    const n = new Set(h);
    let I = !0;
    for (; I; ) {
      I = !1;
      for (const M of l) M.parentId && n.has(M.parentId) && !n.has(M.id) && (n.add(M.id), I = !0);
    }
    u(l.filter((M) => !n.has(M.id))), N([]), z("Seleção removida da demonstração.");
  }, v = (n) => {
    n.kind === "folder" ? (m(n.id), f(""), N([])) : d(n);
  };
  return /* @__PURE__ */ t("section", { className: "th-file-explorer", onDragOver: (n) => n.preventDefault(), onDrop: (n) => {
    n.preventDefault(), j(n.dataTransfer.files);
  }, children: [
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: "Biblioteca de arquivos" }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ t(S, { onClick: () => E(!w), children: [
          /* @__PURE__ */ e(se, { size: 15 }),
          "Nova pasta"
        ] }),
        /* @__PURE__ */ t(S, { className: "th-ad-btn-primary", onClick: () => r.current?.click(), children: [
          /* @__PURE__ */ e(Me, { size: 15 }),
          "Importar arquivos"
        ] }),
        /* @__PURE__ */ e("input", { ref: r, type: "file", multiple: !0, hidden: !0, onChange: (n) => {
          j(n.target.files), n.target.value = "";
        } })
      ] })
    ] }),
    w && /* @__PURE__ */ t("form", { className: "th-ad-inline-form", onSubmit: (n) => {
      n.preventDefault(), y.trim() && (u([...l, { id: crypto.randomUUID(), name: y.trim(), kind: "folder", parentId: s }]), x(""), E(!1));
    }, children: [
      /* @__PURE__ */ t("label", { children: [
        "Nome da pasta",
        /* @__PURE__ */ e("input", { autoFocus: !0, required: !0, value: y, onChange: (n) => x(n.target.value) })
      ] }),
      /* @__PURE__ */ e("button", { type: "submit", className: "th-ad-btn th-ad-btn-primary", children: "Criar pasta" }),
      /* @__PURE__ */ e(S, { onClick: () => E(!1), children: "Cancelar" })
    ] }),
    /* @__PURE__ */ t("div", { className: "th-ad-toolbar th-ad-toolbar-sub", children: [
      /* @__PURE__ */ t("nav", { className: "th-file-breadcrumb", "aria-label": "Caminho da pasta", children: [
        /* @__PURE__ */ e("button", { type: "button", onClick: () => {
          m(null), f("");
        }, children: "Todos os arquivos" }),
        L.map((n) => /* @__PURE__ */ t(ve.Fragment, { children: [
          /* @__PURE__ */ e(_, { size: 13 }),
          /* @__PURE__ */ e("button", { type: "button", onClick: () => {
            m(n.id), f("");
          }, children: n.name })
        ] }, n.id))
      ] }),
      /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ t("label", { className: "th-ad-search", children: [
          /* @__PURE__ */ e(ie, { size: 15 }),
          /* @__PURE__ */ e("span", { className: "th-ad-sr", children: "Buscar arquivos" }),
          /* @__PURE__ */ e("input", { value: c, placeholder: "Buscar arquivos…", onChange: (n) => f(n.target.value) })
        ] }),
        /* @__PURE__ */ e(S, { "aria-label": "Visualizar em grade", "aria-pressed": p === "grid", onClick: () => b("grid"), children: /* @__PURE__ */ e(Ee, { size: 16 }) }),
        /* @__PURE__ */ e(S, { "aria-label": "Visualizar em lista", "aria-pressed": p === "list", onClick: () => b("list"), children: /* @__PURE__ */ e(Fe, { size: 16 }) })
      ] })
    ] }),
    h.length > 0 && /* @__PURE__ */ t("div", { className: "th-ad-selection", children: [
      /* @__PURE__ */ t("span", { children: [
        h.length,
        " selecionado(s)"
      ] }),
      /* @__PURE__ */ t(S, { onClick: q, children: [
        /* @__PURE__ */ e(le, { size: 14 }),
        "Remover seleção"
      ] }),
      /* @__PURE__ */ e(S, { onClick: () => N([]), children: "Limpar seleção" })
    ] }),
    /* @__PURE__ */ e("div", { className: `th-files th-files-${p}`, children: C.map((n) => /* @__PURE__ */ t("article", { className: "th-file-card", "data-selected": h.includes(n.id), children: [
      /* @__PURE__ */ e("input", { type: "checkbox", "aria-label": `Selecionar ${n.name}`, checked: h.includes(n.id), onChange: () => N(h.includes(n.id) ? h.filter((I) => I !== n.id) : [...h, n.id]) }),
      /* @__PURE__ */ t("button", { type: "button", onClick: () => v(n), children: [
        /* @__PURE__ */ e("div", { className: `th-file-preview th-file-${n.kind}`, children: n.kind === "image" && n.url ? /* @__PURE__ */ e("img", { src: n.url, alt: "" }) : n.kind === "folder" ? /* @__PURE__ */ e(se, { size: 35, strokeWidth: 1.5 }) : /* @__PURE__ */ e(Ce, { size: 35, strokeWidth: 1.5 }) }),
        /* @__PURE__ */ t("div", { className: "th-file-label", children: [
          /* @__PURE__ */ e("strong", { children: n.name }),
          /* @__PURE__ */ t("span", { children: [
            n.kind === "folder" ? `${l.filter((I) => I.parentId === n.id).length} itens` : n.size ? `${Math.round(n.size / 1024)} KB` : "Arquivo",
            n.modified ? ` · ${n.modified}` : ""
          ] })
        ] })
      ] })
    ] }, n.id)) }),
    !C.length && /* @__PURE__ */ t("div", { className: "th-ad-empty", children: [
      /* @__PURE__ */ e(se, { size: 32 }),
      /* @__PURE__ */ e("strong", { children: c ? "Nenhum arquivo encontrado." : "Esta pasta está pronta para receber arquivos." }),
      /* @__PURE__ */ e("p", { children: "Arraste arquivos ou use o botão Importar arquivos." })
    ] }),
    g && /* @__PURE__ */ t("div", { className: "th-file-preview-panel", children: [
      /* @__PURE__ */ t("div", { className: "th-ad-toolbar", children: [
        /* @__PURE__ */ e("strong", { children: g.name }),
        /* @__PURE__ */ t("div", { className: "th-ad-actions", children: [
          g.url && /* @__PURE__ */ t("a", { className: "th-ad-btn", href: g.url, download: g.name, children: [
            /* @__PURE__ */ e(ue, { size: 15 }),
            "Baixar"
          ] }),
          /* @__PURE__ */ e(S, { "aria-label": "Fechar prévia", onClick: () => d(null), children: /* @__PURE__ */ e(Ae, { size: 17 }) })
        ] })
      ] }),
      g.kind === "image" ? /* @__PURE__ */ e($e, { src: g.url, alt: g.name }) : g.kind === "audio" ? /* @__PURE__ */ e(Ue, { src: g.url, title: g.name }) : g.kind === "video" ? /* @__PURE__ */ e(Te, { src: g.url }) : g.name.toLowerCase().endsWith(".pdf") ? /* @__PURE__ */ e(Oe, { src: g.url, title: g.name }) : /* @__PURE__ */ e("p", { className: "th-ad-empty", children: "Prévia indisponível para este formato. Use Baixar para abrir o arquivo." })
    ] }),
    /* @__PURE__ */ e("p", { className: "th-ad-status", role: "status", children: $ })
  ] });
}
export {
  S as AdvancedButton,
  Ue as AudioPlayer,
  nt as Calendar,
  ot as Carousel,
  it as Chart,
  Re as CodeBlock,
  dt as CodeEditor,
  _e as DataTable,
  Ze as DescriptionList,
  ht as DiffViewer,
  gt as FileExplorer,
  ut as FilterBuilder,
  $e as Image,
  rt as JSONViewer,
  lt as Kanban,
  et as List,
  ct as MarkdownEditor,
  at as Metric,
  Oe as PDFViewer,
  pt as ResizablePanels,
  st as RichTextEditor,
  tt as Timeline,
  Te as VideoPlayer,
  mt as WorkflowCanvas,
  we as downloadFile,
  Ke as evaluateFilter
};
