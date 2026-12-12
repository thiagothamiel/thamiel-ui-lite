"use client";
import { jsxs as n, jsx as e } from "react/jsx-runtime";
import { useState as v, useRef as L, useEffect as z, useCallback as X } from "react";
import { Button as N, Icon as p, Badge as k, Avatar as U, Dialog as O, TextField as Y } from "./core.js";
function K(i) {
  typeof window < "u" && window.dispatchEvent(new CustomEvent("th-navigate", { detail: { type: "templates", id: i } }));
}
function ie(i, s) {
  const [t, r] = v(s), l = L(t);
  z(() => {
    let m = s;
    try {
      const g = window.localStorage.getItem(i);
      g && (m = JSON.parse(g));
    } catch {
    }
    l.current = m, r(m);
  }, [i]);
  const d = X((m) => {
    const g = typeof m == "function" ? m(l.current) : m;
    l.current = g;
    try {
      window.localStorage.setItem(i, JSON.stringify(g));
    } catch {
    }
    r(g);
  }, [i]);
  return [t, d];
}
function te(i, s, t = "text/plain;charset=utf-8") {
  const r = URL.createObjectURL(new Blob([s], { type: t })), l = document.createElement("a");
  l.href = r, l.download = i, l.click(), window.setTimeout(() => URL.revokeObjectURL(r), 1e3);
}
function se(i, s) {
  const t = s ?? Object.keys(i[0] ?? {}), r = (l) => {
    const d = String(l ?? "");
    return `"${(/^[=+@\-\t\r]/.test(d) ? `'${d}` : d).replaceAll('"', '""')}"`;
  };
  return "\uFEFF" + [t.map(r).join(","), ...i.map((l) => t.map((d) => r(l[d])).join(","))].join(`\r
`);
}
const Z = [
  { id: "T09", label: "Visão geral", icon: "house" },
  { id: "T13", label: "Contatos", icon: "contact" },
  { id: "T10", label: "Marketing", icon: "send", children: [
    { id: "T10", label: "Campanhas" },
    { id: "T15", label: "Formulários" },
    { id: "T20", label: "Estatísticas" },
    { id: "T11", label: "Todas as campanhas" }
  ] },
  { id: "T18", label: "Automações", icon: "workflow" },
  { id: "T17", label: "Conversas", icon: "message-circle", badge: "3" },
  { id: "T16", label: "Biblioteca", icon: "folder" },
  { id: "T19", label: "Integrações", icon: "plug" },
  { id: "T23", label: "Equipe", icon: "users" }
];
function _({ compact: i = !1, onClick: s, light: t = !1 }) {
  return /* @__PURE__ */ n("button", { className: `th-brand ${t ? "th-brand-light" : ""}`, onClick: s ?? (() => K("T01")), "aria-label": "Thamiel UI Lite, página inicial", children: [
    /* @__PURE__ */ n("span", { className: "th-brand-mark", "aria-hidden": "true", children: [
      /* @__PURE__ */ e("i", {}),
      /* @__PURE__ */ e("i", {}),
      /* @__PURE__ */ e("i", {})
    ] }),
    !i && /* @__PURE__ */ n("span", { children: [
      "thamiel",
      /* @__PURE__ */ e("span", { className: "th-brand-lite", children: "UI LITE" })
    ] })
  ] });
}
function le({ children: i }) {
  return /* @__PURE__ */ n("div", { className: "th-demo-notice", children: [
    /* @__PURE__ */ e("span", { className: "th-demo-dot" }),
    i ?? "Ambiente demonstrativo. Dados fictícios e ações realizadas somente neste navegador."
  ] });
}
function re({ title: i, description: s, eyebrow: t, actions: r, children: l }) {
  return /* @__PURE__ */ n("header", { className: "th-page-header", children: [
    /* @__PURE__ */ n("div", { children: [
      t && /* @__PURE__ */ e("p", { className: "th-eyebrow", children: t }),
      /* @__PURE__ */ e("h1", { children: i }),
      s && /* @__PURE__ */ e("p", { className: "th-page-description", children: s }),
      l
    ] }),
    r && /* @__PURE__ */ e("div", { className: "th-page-actions", children: r })
  ] });
}
function oe({ children: i, trailing: s }) {
  return /* @__PURE__ */ n("div", { className: "th-toolbar", children: [
    /* @__PURE__ */ e("div", { className: "th-toolbar-start", children: i }),
    s && /* @__PURE__ */ e("div", { className: "th-toolbar-end", children: s })
  ] });
}
function ce({ title: i, description: s, action: t, children: r, className: l = "" }) {
  return /* @__PURE__ */ n("section", { className: `th-section ${l}`, children: [
    (i || t) && /* @__PURE__ */ n("header", { className: "th-section-header", children: [
      /* @__PURE__ */ n("div", { children: [
        i && /* @__PURE__ */ e("h2", { children: i }),
        s && /* @__PURE__ */ e("p", { children: s })
      ] }),
      t
    ] }),
    r
  ] });
}
function de({ children: i, title: s = "Visão geral", active: t = "T09", navigation: r = Z, onNavigate: l = K, workspace: d = "Estúdio Aurora", compact: m = !1 }) {
  const [g, M] = v(m), [u, T] = v(!1), [h, V] = v(!1), $ = L(null), R = L(null), D = L(null), [B, q] = v(""), [H, y] = v(!1), [J, E] = v(!1), [P, S] = v(!1), [C, W] = v(!0), [G, A] = v(!1);
  z(() => {
    const a = $.current;
    if (!a) return;
    const o = () => V((a.clientWidth || window.innerWidth) <= 760);
    o();
    const c = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(o);
    return c?.observe(a), window.addEventListener("resize", o), () => {
      c?.disconnect(), window.removeEventListener("resize", o);
    };
  }, []), z(() => {
    h || T(!1);
  }, [h]);
  const x = () => {
    T(!1), window.requestAnimationFrame(() => D.current?.focus());
  };
  z(() => {
    const a = R.current;
    if (!h || !u || !a) return;
    const o = () => Array.from(a.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'));
    (o()[0] ?? a).focus();
    const c = (b) => {
      if (b.key === "Escape") {
        b.preventDefault(), x();
        return;
      }
      if (b.key !== "Tab") return;
      const j = o(), I = j[0], F = j[j.length - 1];
      I ? b.shiftKey && document.activeElement === I ? (b.preventDefault(), F.focus()) : !b.shiftKey && document.activeElement === F && (b.preventDefault(), I.focus()) : (b.preventDefault(), a.focus());
    };
    return a.addEventListener("keydown", c), () => a.removeEventListener("keydown", c);
  }, [h, u]), z(() => {
    const a = (o) => {
      (o.metaKey || o.ctrlKey) && o.key.toLowerCase() === "k" && (o.preventDefault(), T(!1), y(!0));
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, []);
  const w = g && !h, Q = [...r.flatMap((a) => [a, ...a.children ?? []]), { id: "T22", label: "Configurações" }, { id: "T21", label: "Plano e consumo" }], f = (a) => {
    l(a), u && x(), y(!1);
  };
  return /* @__PURE__ */ n("div", { ref: $, className: `th-app-shell ${w ? "th-app-collapsed" : ""} ${u ? "th-app-menu-open" : ""}`, children: [
    u && /* @__PURE__ */ e("button", { className: "th-app-scrim", "aria-label": "Fechar navegação", tabIndex: -1, "aria-hidden": "true", onClick: x }),
    /* @__PURE__ */ n("aside", { ref: R, className: "th-app-sidebar", "aria-label": "Navegação da aplicação", "aria-hidden": h && !u || void 0, inert: h && !u, role: h && u ? "dialog" : void 0, "aria-modal": h && u || void 0, tabIndex: -1, children: [
      /* @__PURE__ */ n("div", { className: "th-app-brand-row", children: [
        /* @__PURE__ */ e(_, { compact: w, onClick: () => f("T09") }),
        /* @__PURE__ */ e(N, { variant: "ghost", size: "sm", "aria-label": h ? "Fechar navegação" : w ? "Expandir menu" : "Recolher menu", onClick: () => h ? x() : M(!g), children: /* @__PURE__ */ e(p, { name: h ? "x" : "panel-left", size: 17 }) })
      ] }),
      /* @__PURE__ */ e("nav", { className: "th-app-nav", children: r.map((a, o) => /* @__PURE__ */ n("div", { className: "th-app-nav-group", children: [
        /* @__PURE__ */ n("button", { className: `th-app-nav-item ${t === a.id && !a.children ? "th-active" : ""}`, title: w ? a.label : void 0, onClick: () => f(a.id), "aria-current": t === a.id && !a.children ? "page" : void 0, children: [
          /* @__PURE__ */ e(p, { name: a.icon ?? "circle", size: 19 }),
          /* @__PURE__ */ e("span", { children: a.label }),
          a.badge && /* @__PURE__ */ e(k, { tone: "brand", children: a.badge })
        ] }),
        a.children && !w && /* @__PURE__ */ e("div", { className: "th-app-subnav", children: a.children.map((c) => /* @__PURE__ */ n("button", { className: `th-app-nav-item ${t === c.id ? "th-active" : ""}`, "aria-current": t === c.id ? "page" : void 0, onClick: () => f(c.id), children: [
          /* @__PURE__ */ e("span", { children: c.label }),
          c.badge && /* @__PURE__ */ e(k, { children: c.badge })
        ] }, c.id)) })
      ] }, `${a.label}-${o}`)) }),
      /* @__PURE__ */ n("div", { className: "th-app-sidebar-bottom", children: [
        /* @__PURE__ */ n("button", { className: `th-app-nav-item ${t === "T22" ? "th-active" : ""}`, title: w ? "Configurações" : void 0, onClick: () => f("T22"), children: [
          /* @__PURE__ */ e(p, { name: "settings", size: 19 }),
          /* @__PURE__ */ e("span", { children: "Configurações" })
        ] }),
        /* @__PURE__ */ n("button", { className: "th-account-switch", onClick: () => {
          T(!1), A(!0);
        }, "aria-label": `Conta ${d}`, children: [
          /* @__PURE__ */ e(U, { name: d, size: "sm" }),
          /* @__PURE__ */ n("span", { children: [
            d,
            /* @__PURE__ */ e("small", { children: "Espaço demonstrativo" })
          ] }),
          /* @__PURE__ */ e(p, { name: "chevrons-up-down", size: 15 })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ n("div", { className: "th-app-main", inert: h && u, children: [
      /* @__PURE__ */ n("div", { className: "th-app-topbar", children: [
        /* @__PURE__ */ n("div", { className: "th-app-topbar-context", children: [
          /* @__PURE__ */ e(N, { ref: D, variant: "ghost", size: "sm", className: "th-app-mobile-toggle", "aria-label": "Abrir navegação", "aria-expanded": u, onClick: () => T(!0), children: /* @__PURE__ */ e(p, { name: "menu", size: 20 }) }),
          /* @__PURE__ */ e("span", { children: s })
        ] }),
        /* @__PURE__ */ n("div", { className: "th-app-topbar-tools", children: [
          /* @__PURE__ */ n(N, { variant: "ghost", size: "sm", "aria-label": "Buscar na aplicação", onClick: () => y(!0), children: [
            /* @__PURE__ */ e(p, { name: "search", size: 18 }),
            /* @__PURE__ */ e("span", { className: "th-app-search-label", children: "Buscar" }),
            /* @__PURE__ */ e("kbd", { children: "⌘ K" })
          ] }),
          /* @__PURE__ */ n(N, { variant: "ghost", size: "sm", className: "th-app-plan-action", onClick: () => f("T21"), children: [
            /* @__PURE__ */ e(p, { name: "activity", size: 17 }),
            "Consumo e plano"
          ] }),
          /* @__PURE__ */ e(N, { variant: "ghost", size: "sm", "aria-label": "Central de ajuda", onClick: () => E(!0), children: /* @__PURE__ */ e(p, { name: "circle-help", size: 19 }) }),
          /* @__PURE__ */ n(N, { variant: "ghost", size: "sm", "aria-label": C ? "Notificações, 2 não lidas" : "Notificações", className: "th-notification-button", onClick: () => S(!0), children: [
            /* @__PURE__ */ e(p, { name: "bell", size: 19 }),
            C && /* @__PURE__ */ e("span", { className: "th-unread-dot" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("main", { className: "th-app-content", children: i }),
      /* @__PURE__ */ n("div", { className: "th-app-footnote", children: [
        "Thamiel UI Lite ",
        /* @__PURE__ */ e("span", { children: "•" }),
        " Experiência de demonstração"
      ] })
    ] }),
    /* @__PURE__ */ n(O, { open: H, onOpenChange: y, title: "Encontrar uma página", children: [
      /* @__PURE__ */ e(Y, { label: "Buscar na aplicação", value: B, onChange: (a) => q(a.target.value), placeholder: "Contatos, campanhas, configurações..." }),
      /* @__PURE__ */ e("div", { className: "th-search-results", children: Q.filter((a, o, c) => c.findIndex((b) => b.id === a.id) === o).filter((a) => a.label.toLowerCase().includes(B.toLowerCase())).map((a) => /* @__PURE__ */ n("button", { onClick: () => f(a.id), children: [
        /* @__PURE__ */ e(p, { name: a.icon ?? "fileText", size: 18 }),
        /* @__PURE__ */ e("span", { children: a.label })
      ] }, a.id)) })
    ] }),
    /* @__PURE__ */ e(O, { open: J, onOpenChange: E, title: "Como podemos ajudar?", description: "Este ambiente demonstra os padrões de uma central de ajuda.", children: /* @__PURE__ */ n("div", { className: "th-help-choices", children: [
      /* @__PURE__ */ n("button", { onClick: () => {
        E(!1), f("T24");
      }, children: [
        /* @__PURE__ */ e(p, { name: "book-open" }),
        /* @__PURE__ */ n("span", { children: [
          /* @__PURE__ */ e("strong", { children: "Guias e documentação" }),
          /* @__PURE__ */ e("small", { children: "Veja como começar e integrar sua aplicação." })
        ] })
      ] }),
      /* @__PURE__ */ n("button", { onClick: () => {
        E(!1), f("T17");
      }, children: [
        /* @__PURE__ */ e(p, { name: "message-circle" }),
        /* @__PURE__ */ n("span", { children: [
          /* @__PURE__ */ e("strong", { children: "Conversar com a equipe" }),
          /* @__PURE__ */ e("small", { children: "Abra uma conversa demonstrativa." })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ e(O, { open: P, onOpenChange: S, title: "Suas notificações", footer: /* @__PURE__ */ e(N, { variant: "secondary", onClick: () => W(!1), children: "Marcar todas como lidas" }), children: /* @__PURE__ */ n("div", { className: "th-notification-list", children: [
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e(k, { tone: C ? "brand" : "neutral", children: C ? "Nova" : "Lida" }),
        /* @__PURE__ */ e("strong", { children: "A importação terminou" }),
        /* @__PURE__ */ e("p", { children: "Seus 24 contatos demonstrativos estão organizados." }),
        /* @__PURE__ */ e("small", { children: "Há 12 minutos" })
      ] }),
      /* @__PURE__ */ n("div", { children: [
        /* @__PURE__ */ e(k, { tone: C ? "brand" : "neutral", children: C ? "Nova" : "Lida" }),
        /* @__PURE__ */ e("strong", { children: "Seu resumo está pronto" }),
        /* @__PURE__ */ e("p", { children: "Confira os indicadores da sua operação de exemplo." }),
        /* @__PURE__ */ e(N, { variant: "ghost", size: "sm", onClick: () => {
          S(!1), f("T20");
        }, children: "Ver relatório " })
      ] })
    ] }) }),
    /* @__PURE__ */ n(O, { open: G, onOpenChange: A, title: "Seu espaço de trabalho", children: [
      /* @__PURE__ */ n("div", { className: "th-account-summary", children: [
        /* @__PURE__ */ e(U, { name: d }),
        /* @__PURE__ */ n("div", { children: [
          /* @__PURE__ */ e("strong", { children: d }),
          /* @__PURE__ */ e("p", { children: "Marina Costa • Administradora" })
        ] }),
        /* @__PURE__ */ e(k, { tone: "brand", children: "Demo" })
      ] }),
      /* @__PURE__ */ e(N, { variant: "secondary", onClick: () => {
        A(!1), f("T22");
      }, children: "Configurar organização" })
    ] })
  ] });
}
export {
  de as AppShell,
  _ as Brand,
  le as DemoNotice,
  re as PageHeader,
  ce as Section,
  oe as Toolbar,
  se as csvText,
  Z as defaultAppNavigation,
  te as downloadText,
  K as navigateTemplate,
  ie as useLocalState
};
