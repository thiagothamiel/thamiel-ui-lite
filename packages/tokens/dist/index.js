const p = [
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
], l = "Thamiel UI Lite", f = "0.1.0", u = { light: { brand: "{palette.brand}", "brand-soft": "{palette.soft}", action: "{palette.action}", "on-action": "#FFFFFF", accent: "{palette.accent}", bg: "#FCFDFB", surface: "#FFFFFF", "surface-alt": "#F4F6F2", text: "#1B211C", muted: "#626B64", border: "#DDE3DC", success: "#197546", warning: "#8A5809", danger: "#B93632", info: "#2B58AD" }, dark: { brand: "{palette.brand}", "brand-soft": "#23302A", action: "{palette.brand}", "on-action": "#15201B", accent: "{palette.brand}", bg: "#101612", surface: "#19211C", "surface-alt": "#222D25", text: "#F2F6F1", muted: "#B8C4BA", border: "#3E4B41", success: "#91E3B2", warning: "#F5CA74", danger: "#FFB3AC", info: "#A7C8FF" } }, b = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64, 20: 80, 24: 96 }, D = { sm: 8, md: 12, lg: 16, xl: 24, round: 999 }, r = {
  name: l,
  version: f,
  modes: u,
  spacing: b,
  radii: D
}, d = p, g = r.spacing, C = r.radii;
function E(a) {
  return d.find((t) => t.id === a) ?? d[0];
}
function B(a = "citrus", t = "light") {
  const n = E(a), o = r.modes[t === "dark" ? "dark" : "light"], c = {};
  for (const i of Object.keys(o)) {
    const s = o[i], e = /^\{palette\.(brand|action|soft|accent)\}$/.exec(s);
    c[i] = e ? n[e[1]] : s;
  }
  return c;
}
function A(a, t = "light", n = "comfortable") {
  return { name: r.name, version: r.version, theme: a, mode: t, density: n, tokens: B(a, t) };
}
function h(a, t) {
  const n = (i) => (i.replace("#", "").match(/.{2}/g)?.map((e) => parseInt(e, 16) / 255) ?? [0, 0, 0]).map((e) => e <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4)).reduce((e, F, m) => e + F * [0.2126, 0.7152, 0.0722][m], 0), o = n(a), c = n(t);
  return (Math.max(o, c) + 0.05) / (Math.min(o, c) + 0.05);
}
export {
  h as colorContrast,
  A as exportTheme,
  E as getPalette,
  d as palettes,
  C as radii,
  g as spacing,
  B as themeTokens
};
