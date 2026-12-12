"use client";
import { jsx as F } from "react/jsx-runtime";
import { createContext as g, useMemo as u, useState as m, useEffect as C, useContext as A } from "react";
const v = [
  {
    id: "citrus",
    name: "Citrus",
    description: "Leve, natural e cheio de vida.",
    brand: "#B7F59B",
    action: "#17251B",
    soft: "#F3FAEE",
    accent: "#6358DE"
  },
  {
    id: "oceano",
    name: "Oceano",
    description: "Clareza para ideias que vão longe.",
    brand: "#BFDBFE",
    action: "#1D4ED8",
    soft: "#F3F7FF",
    accent: "#1D4ED8"
  },
  {
    id: "indigo",
    name: "Índigo",
    description: "Precisão com uma presença marcante.",
    brand: "#C7D2FE",
    action: "#4338CA",
    soft: "#F6F5FF",
    accent: "#4338CA"
  },
  {
    id: "violeta",
    name: "Violeta",
    description: "Um espaço para novas possibilidades.",
    brand: "#DDD6FE",
    action: "#6D28D9",
    soft: "#FAF6FF",
    accent: "#6D28D9"
  },
  {
    id: "petroleo",
    name: "Petróleo",
    description: "Equilíbrio para produtos complexos.",
    brand: "#99F6E4",
    action: "#0F766E",
    soft: "#F1FAF7",
    accent: "#0F766E"
  },
  {
    id: "coral",
    name: "Coral",
    description: "Proximidade em cada interação.",
    brand: "#FECDC5",
    action: "#B93832",
    soft: "#FFF7F5",
    accent: "#B93832"
  },
  {
    id: "ambar",
    name: "Âmbar",
    description: "Energia com um toque acolhedor.",
    brand: "#FDE68A",
    action: "#92400E",
    soft: "#FFFAEC",
    accent: "#92400E"
  },
  {
    id: "terracota",
    name: "Terracota",
    description: "Personalidade em tons orgânicos.",
    brand: "#EBC7B6",
    action: "#8C432D",
    soft: "#FBF6F1",
    accent: "#8C432D"
  },
  {
    id: "framboesa",
    name: "Framboesa",
    description: "Expressiva, próxima e confiante.",
    brand: "#FBCFE8",
    action: "#BE185D",
    soft: "#FFF5FA",
    accent: "#BE185D"
  },
  {
    id: "grafite",
    name: "Grafite",
    description: "O essencial, com todos os detalhes.",
    brand: "#CBD5E1",
    action: "#334155",
    soft: "#F5F7FA",
    accent: "#475569"
  }
], y = "Thamiel UI Lite", x = "0.1.0", k = { light: { brand: "{palette.brand}", "brand-soft": "{palette.soft}", action: "{palette.action}", "on-action": "#FFFFFF", accent: "{palette.accent}", bg: "#FCFDFB", surface: "#FFFFFF", "surface-alt": "#F4F6F2", text: "#1B211C", muted: "#626B64", border: "#DDE3DC", success: "#197546", warning: "#8A5809", danger: "#B93632", info: "#2B58AD" }, dark: { brand: "{palette.brand}", "brand-soft": "#23302A", action: "{palette.brand}", "on-action": "#15201B", accent: "{palette.brand}", bg: "#101612", surface: "#19211C", "surface-alt": "#222D25", text: "#F2F6F1", muted: "#B8C4BA", border: "#3E4B41", success: "#91E3B2", warning: "#F5CA74", danger: "#FFB3AC", info: "#A7C8FF" } }, l = {
  name: y,
  version: x,
  modes: k
}, f = v;
function p(e) {
  return f.find((t) => t.id === e) ?? f[0];
}
function T(e = "citrus", t = "light") {
  const a = p(e), i = l.modes[t === "dark" ? "dark" : "light"], n = {};
  for (const o of Object.keys(i)) {
    const c = i[o], d = /^\{palette\.(brand|action|soft|accent)\}$/.exec(c);
    n[o] = d ? a[d[1]] : c;
  }
  return n;
}
function O(e, t = "light", a = "comfortable") {
  return { name: l.name, version: l.version, theme: e, mode: t, density: a, tokens: T(e, t) };
}
const b = g({ theme: "citrus", mode: "light", density: "comfortable", setTheme: () => {
}, setMode: () => {
}, setDensity: () => {
} }), h = "thamiel-ui-lite:appearance";
function S() {
  try {
    return JSON.parse(localStorage.getItem(h) ?? "{}");
  } catch {
    return {};
  }
}
function w({ children: e, initialTheme: t = "citrus", initialMode: a = "light", initialDensity: i = "comfortable", persist: n = !1 }) {
  const o = u(() => n ? S() : {}, [n]), [c, d] = m(p(o.theme ?? t).id), [r, D] = m(o.mode === "dark" ? "dark" : a), [s, E] = m(o.density === "compact" ? "compact" : i);
  C(() => {
    if (n) try {
      localStorage.setItem(h, JSON.stringify({ theme: c, mode: r, density: s }));
    } catch {
    }
  }, [n, c, r, s]);
  const B = u(() => ({ theme: c, mode: r, density: s, setTheme: d, setMode: D, setDensity: E }), [c, r, s]);
  return /* @__PURE__ */ F(b.Provider, { value: B, children: /* @__PURE__ */ F("div", { "data-th-ui": "lite", "data-theme": c, "data-mode": r, "data-density": s, className: "th-theme-root", children: e }) });
}
const P = () => A(b);
function j() {
  const { theme: e, mode: t, density: a } = P();
  return { "data-th-ui": "lite", "data-theme": e, "data-mode": t, "data-density": a };
}
function N({ children: e, className: t = "" }) {
  const a = j();
  return /* @__PURE__ */ F("div", { ...a, className: t, children: e });
}
function R(e, t, a) {
  const i = new Blob([JSON.stringify(O(e, t, a), null, 2)], { type: "application/json" }), n = URL.createObjectURL(i), o = document.createElement("a");
  o.href = n, o.download = `thamiel-ui-lite-${e}.json`, o.click(), URL.revokeObjectURL(n);
}
export {
  w as ThemeProvider,
  N as ThemeScope,
  R as downloadTheme,
  P as useTheme,
  j as useThemeAttributes
};
