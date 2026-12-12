"use client";
import { jsxs as r, jsx as e, Fragment as B } from "react/jsx-runtime";
import { useState as o, useRef as G, useEffect as R } from "react";
import { GlobalWorkerOptions as E, getDocument as L } from "pdfjs-dist";
import V from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Download as q, ChevronLeft as I, ChevronRight as O, Minus as S, Plus as U, RotateCw as W } from "lucide-react";
import { AdvancedButton as d } from "../advanced.js";
E.workerSrc = V;
function X({ src: p = "/demo.pdf", title: x = "Documento demonstrativo", initialPage: b = 1, workerSrc: w }) {
  const [a, M] = o(null), [i, f] = o(b), [s, N] = o(1), [C, $] = o(0), [P, h] = o(!0), [k, g] = o(""), [F, T] = o(""), v = G(null), [z, j] = o(0);
  return R(() => {
    w && (E.workerSrc = w);
    let t = !1;
    h(!0), g(""), M(null);
    const l = L(p);
    return l.promise.then((n) => {
      t || (M(n), f(Math.min(Math.max(1, b), n.numPages)));
    }).catch((n) => {
      t || (g(`Não foi possível abrir este PDF. ${n.message}`), h(!1));
    }), () => {
      t = !0, l.destroy();
    };
  }, [p, b, w, z]), R(() => {
    if (!a || !v.current) return;
    let t = !1, l;
    return h(!0), g(""), a.getPage(i).then(async (n) => {
      if (t || !v.current) return;
      const m = Math.min(window.devicePixelRatio || 1, 2), u = n.getViewport({ scale: s, rotation: C }), c = v.current;
      c.height = Math.floor(u.height * m), c.width = Math.floor(u.width * m), c.style.width = `${u.width}px`, c.style.height = `${u.height}px`;
      const D = c.getContext("2d");
      if (!D) throw new Error("Canvas indisponível");
      if (l = n.render({ canvas: c, canvasContext: D, viewport: u, transform: m !== 1 ? [m, 0, 0, m, 0, 0] : void 0 }), await l.promise, t) return;
      const A = await n.getTextContent();
      t || (T(A.items.map((y) => "str" in y ? y.str : "").join(" ")), h(!1));
    }).catch((n) => {
      !t && n.name !== "RenderingCancelledException" && (g(`Erro ao renderizar a página: ${n.message}`), h(!1));
    }), () => {
      t = !0, l?.cancel();
    };
  }, [a, i, s, C]), /* @__PURE__ */ r("section", { className: "th-pdf-viewer", "aria-label": x, children: [
    /* @__PURE__ */ r("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ e("strong", { children: x }),
      /* @__PURE__ */ r("a", { className: "th-ad-btn", href: p, download: !0, children: [
        /* @__PURE__ */ e(q, { size: 14 }),
        "Baixar PDF"
      ] })
    ] }),
    /* @__PURE__ */ r("div", { className: "th-editor-toolbar", children: [
      /* @__PURE__ */ e(d, { "aria-label": "Página anterior", disabled: i <= 1 || !a, onClick: () => f(Math.max(1, i - 1)), children: /* @__PURE__ */ e(I, { size: 16 }) }),
      /* @__PURE__ */ r("label", { className: "th-ad-actions", children: [
        /* @__PURE__ */ e("span", { className: "th-ad-sr", children: "Página do PDF" }),
        /* @__PURE__ */ e("input", { type: "number", min: 1, max: a?.numPages ?? 1, value: i, disabled: !a, onChange: (t) => f(Math.min(a?.numPages ?? 1, Math.max(1, Number(t.target.value) || 1))) }),
        /* @__PURE__ */ r("span", { className: "th-pdf-page-count", children: [
          "de ",
          a?.numPages ?? "…"
        ] })
      ] }),
      /* @__PURE__ */ e(d, { "aria-label": "Próxima página", disabled: !a || i >= a.numPages, onClick: () => f(Math.min(a?.numPages ?? 1, i + 1)), children: /* @__PURE__ */ e(O, { size: 16 }) }),
      /* @__PURE__ */ e("span", { style: { flex: 1 } }),
      /* @__PURE__ */ e(d, { "aria-label": "Diminuir zoom", disabled: s <= 0.4, onClick: () => N(Math.max(0.4, Math.round((s - 0.2) * 10) / 10)), children: /* @__PURE__ */ e(S, { size: 15 }) }),
      /* @__PURE__ */ r("span", { className: "th-pdf-page-count", children: [
        Math.round(s * 100),
        "%"
      ] }),
      /* @__PURE__ */ e(d, { "aria-label": "Aumentar zoom", disabled: s >= 2.4, onClick: () => N(Math.min(2.4, Math.round((s + 0.2) * 10) / 10)), children: /* @__PURE__ */ e(U, { size: 15 }) }),
      /* @__PURE__ */ e(d, { "aria-label": "Girar página", onClick: () => $((C + 90) % 360), children: /* @__PURE__ */ e(W, { size: 15 }) })
    ] }),
    k ? /* @__PURE__ */ r("div", { className: "th-pdf-error", role: "alert", children: [
      /* @__PURE__ */ e("p", { children: k }),
      /* @__PURE__ */ e(d, { onClick: () => j(z + 1), children: "Tentar novamente" }),
      /* @__PURE__ */ e("a", { href: p, target: "_blank", rel: "noreferrer", children: "Abrir arquivo em outra guia" })
    ] }) : /* @__PURE__ */ r(B, { children: [
      /* @__PURE__ */ e("div", { className: "th-pdf-canvas-wrap", "aria-busy": P, children: /* @__PURE__ */ e("canvas", { ref: v, "aria-label": `Página ${i} do documento ${x}` }) }),
      P && /* @__PURE__ */ e("p", { className: "th-ad-status", role: "status", children: "Carregando página…" }),
      /* @__PURE__ */ r("details", { className: "th-pdf-text", children: [
        /* @__PURE__ */ r("summary", { children: [
          "Texto acessível da página ",
          i
        ] }),
        /* @__PURE__ */ e("p", { children: F || "Esta página não contém texto extraível." })
      ] })
    ] })
  ] });
}
export {
  X as PDFViewerImpl
};
