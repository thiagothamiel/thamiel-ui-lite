"use client";
import { jsx as i, jsxs as n } from "react/jsx-runtime";
import j, { useState as u, useEffect as C, useMemo as w } from "react";
import { useEditor as y, EditorContent as T } from "@tiptap/react";
import H from "@tiptap/starter-kit";
import R from "@uiw/react-codemirror";
import { json as B } from "@codemirror/lang-json";
import { javascript as U } from "@codemirror/lang-javascript";
import { css as D } from "@codemirror/lang-css";
import { EditorView as F } from "@codemirror/view";
import { marked as O } from "marked";
import N from "dompurify";
import { Bold as L, Italic as E, Underline as P, Heading2 as M, Heading3 as J, List as S, ListOrdered as q, Quote as K, Code2 as A, Minus as Q, Link as I, Undo2 as V, Redo2 as W, Download as z, Columns2 as _, Eye as $ } from "lucide-react";
import { AdvancedButton as a, downloadFile as x } from "../advanced.js";
function G(s) {
  return N.sanitize(O.parse(s, { async: !1, gfm: !0 }));
}
function de({ value: s, onChange: b, label: r = "Editor de conteúdo", placeholder: d = "Escreva seu conteúdo…" }) {
  const [h, o] = u(!1), [l, f] = u(""), [p, v] = u(0), [, c] = u(0), e = y({ extensions: [H.configure({ heading: { levels: [2, 3] }, link: { openOnClick: !1 } })], content: s ?? "<h2>Conversas que aproximam.</h2><p>Crie mensagens claras, úteis e com a identidade da sua marca.</p>", immediatelyRender: !1, editorProps: { attributes: { role: "textbox", "aria-label": r, "aria-multiline": "true", "data-placeholder": d } }, onUpdate: ({ editor: t }) => {
    b?.(t.getHTML()), v(t.getText().length);
  }, onSelectionUpdate: () => c((t) => t + 1), onTransaction: () => c((t) => t + 1) });
  if (C(() => {
    e && s !== void 0 && s !== e.getHTML() && (e.commands.setContent(s, { emitUpdate: !1 }), v(e.getText().length));
  }, [s, e]), C(() => {
    e && v(e.getText().length);
  }, [e]), !e) return /* @__PURE__ */ i("div", { className: "th-ad-loading", children: "Preparando editor…" });
  const k = [{ label: "Negrito", icon: /* @__PURE__ */ i(L, { size: 15 }), active: e.isActive("bold"), action: () => e.chain().focus().toggleBold().run() }, { label: "Itálico", icon: /* @__PURE__ */ i(E, { size: 15 }), active: e.isActive("italic"), action: () => e.chain().focus().toggleItalic().run() }, { label: "Sublinhado", icon: /* @__PURE__ */ i(P, { size: 15 }), active: e.isActive("underline"), action: () => e.chain().focus().toggleUnderline().run() }, { label: "Título", icon: /* @__PURE__ */ i(M, { size: 15 }), active: e.isActive("heading", { level: 2 }), action: () => e.chain().focus().toggleHeading({ level: 2 }).run() }, { label: "Subtítulo", icon: /* @__PURE__ */ i(J, { size: 15 }), active: e.isActive("heading", { level: 3 }), action: () => e.chain().focus().toggleHeading({ level: 3 }).run() }, { label: "Lista", icon: /* @__PURE__ */ i(S, { size: 15 }), active: e.isActive("bulletList"), action: () => e.chain().focus().toggleBulletList().run() }, { label: "Lista numerada", icon: /* @__PURE__ */ i(q, { size: 15 }), active: e.isActive("orderedList"), action: () => e.chain().focus().toggleOrderedList().run() }, { label: "Citação", icon: /* @__PURE__ */ i(K, { size: 15 }), active: e.isActive("blockquote"), action: () => e.chain().focus().toggleBlockquote().run() }, { label: "Bloco de código", icon: /* @__PURE__ */ i(A, { size: 15 }), active: e.isActive("codeBlock"), action: () => e.chain().focus().toggleCodeBlock().run() }, { label: "Linha divisória", icon: /* @__PURE__ */ i(Q, { size: 15 }), active: !1, action: () => e.chain().focus().setHorizontalRule().run() }];
  return /* @__PURE__ */ n("section", { className: "th-rich-editor", "aria-label": r, children: [
    /* @__PURE__ */ n("div", { className: "th-editor-toolbar", role: "toolbar", "aria-label": "Formatação", children: [
      k.map((t) => /* @__PURE__ */ i(a, { "aria-label": t.label, title: t.label, "aria-pressed": t.active, "data-active": t.active, onClick: t.action, children: t.icon }, t.label)),
      /* @__PURE__ */ i(a, { "aria-label": "Inserir link", title: "Inserir link", "aria-pressed": e.isActive("link"), onClick: () => {
        f(e.getAttributes("link").href ?? ""), o(!h);
      }, children: /* @__PURE__ */ i(I, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Desfazer", title: "Desfazer", disabled: !e.can().undo(), onClick: () => e.chain().focus().undo().run(), children: /* @__PURE__ */ i(V, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Refazer", title: "Refazer", disabled: !e.can().redo(), onClick: () => e.chain().focus().redo().run(), children: /* @__PURE__ */ i(W, { size: 15 }) })
    ] }),
    h && /* @__PURE__ */ n("form", { className: "th-ad-inline-form", onSubmit: (t) => {
      t.preventDefault(), l.trim() ? e.chain().focus().extendMarkRange("link").setLink({ href: l }).run() : e.chain().focus().unsetLink().run(), o(!1);
    }, children: [
      /* @__PURE__ */ n("label", { children: [
        "Endereço do link",
        /* @__PURE__ */ i("input", { type: "url", placeholder: "https://exemplo.com", value: l, onChange: (t) => f(t.target.value), autoFocus: !0 })
      ] }),
      /* @__PURE__ */ i("button", { type: "submit", className: "th-ad-btn", children: "Aplicar link" }),
      /* @__PURE__ */ i(a, { onClick: () => {
        e.chain().focus().unsetLink().run(), o(!1);
      }, children: "Remover link" })
    ] }),
    /* @__PURE__ */ i(T, { editor: e, className: "th-rich-content" }),
    /* @__PURE__ */ n("div", { className: "th-editor-footer", children: [
      /* @__PURE__ */ n("span", { children: [
        p,
        " caracteres · HTML estruturado"
      ] }),
      /* @__PURE__ */ n(a, { onClick: () => x("conteudo.html", N.sanitize(e.getHTML()), "text/html"), children: [
        /* @__PURE__ */ i(z, { size: 13 }),
        "Exportar HTML"
      ] })
    ] })
  ] });
}
function he({ value: s, onChange: b, language: r = "json", height: d = "280px", readOnly: h = !1, label: o = "Editor de código" }) {
  const [l, f] = u(s ?? `{
  "workspace": "thamiel",
  "theme": "citrus",
  "active": true
}`), [p, v] = u(!1), [c, e] = u("");
  C(() => {
    s !== void 0 && f(s);
  }, [s]), C(() => {
    if (r === "json")
      try {
        JSON.parse(l), e("");
      } catch (m) {
        e(m.message);
      }
    else e("");
  }, [l, r]);
  const k = w(() => [...r === "json" ? [B()] : r === "javascript" || r === "typescript" ? [U({ typescript: r === "typescript", jsx: !0 })] : r === "css" ? [D()] : [], ...p ? [F.lineWrapping] : []], [r, p]), t = (m) => {
    f(m), b?.(m);
  };
  return /* @__PURE__ */ n("section", { className: "th-code-editor", "aria-label": o, children: [
    /* @__PURE__ */ n("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ i("strong", { children: r === "text" ? "Texto" : r }),
      /* @__PURE__ */ n("div", { className: "th-ad-actions", children: [
        r === "json" && /* @__PURE__ */ i(a, { disabled: !!c || h, onClick: () => t(JSON.stringify(JSON.parse(l), null, 2)), children: "Formatar JSON" }),
        /* @__PURE__ */ i(a, { "aria-pressed": p, onClick: () => v(!p), children: "Quebrar linhas" }),
        /* @__PURE__ */ n(a, { onClick: () => x(`codigo.${r === "javascript" ? "js" : r === "typescript" ? "ts" : r === "text" ? "txt" : r}`, l, "text/plain"), children: [
          /* @__PURE__ */ i(z, { size: 14 }),
          "Baixar"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ i(R, { value: l, height: d, extensions: k, onChange: t, editable: !h, readOnly: h, "aria-label": o, basicSetup: { lineNumbers: !0, foldGutter: !0, highlightActiveLine: !0, autocompletion: !0, searchKeymap: !0 } }),
    /* @__PURE__ */ n("div", { className: "th-editor-footer", children: [
      /* @__PURE__ */ n("span", { children: [
        l.split(`
`).length,
        " linhas · ",
        l.length,
        " caracteres"
      ] }),
      /* @__PURE__ */ i("span", { role: "status", style: { color: c ? "var(--th-danger)" : "var(--th-success)" }, children: r === "json" ? c ? `JSON inválido: ${c}` : "JSON válido" : h ? "Somente leitura" : "Edição local · nenhum código é executado" })
    ] })
  ] });
}
function me({ value: s, onChange: b, label: r = "Editor Markdown" }) {
  const [d, h] = u(s ?? `# Uma base para criar melhor

Componentes consistentes para todos os seus projetos.

## Pronto para usar

* Dez temas completos
* Interface em português
* Exemplos funcionais

> Menos decisões repetidas. Mais tempo para o produto.
`), [o, l] = u("split"), f = j.useRef(null);
  C(() => {
    s !== void 0 && h(s);
  }, [s]);
  const p = (e) => {
    h(e), b?.(e);
  }, v = w(() => G(d), [d]), c = (e, k = "") => {
    const t = f.current;
    if (!t) return;
    const m = t.selectionStart, g = t.selectionEnd;
    p(d.slice(0, m) + e + (d.slice(m, g) || "texto") + k + d.slice(g)), requestAnimationFrame(() => {
      t.focus(), t.setSelectionRange(m + e.length, m + e.length + (g - m || 5));
    });
  };
  return /* @__PURE__ */ n("section", { className: "th-markdown-editor", "aria-label": r, children: [
    /* @__PURE__ */ n("div", { className: "th-editor-toolbar", children: [
      /* @__PURE__ */ i(a, { "aria-label": "Inserir negrito", onClick: () => c("**", "**"), disabled: o === "preview", children: /* @__PURE__ */ i(L, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Inserir itálico", onClick: () => c("*", "*"), disabled: o === "preview", children: /* @__PURE__ */ i(E, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Inserir título", onClick: () => c("## "), disabled: o === "preview", children: /* @__PURE__ */ i(M, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Inserir lista", onClick: () => c(`
* `), disabled: o === "preview", children: /* @__PURE__ */ i(S, { size: 15 }) }),
      /* @__PURE__ */ i(a, { "aria-label": "Inserir link", onClick: () => c("[", "](https://exemplo.com)"), disabled: o === "preview", children: /* @__PURE__ */ i(I, { size: 15 }) }),
      /* @__PURE__ */ i("span", { style: { flex: 1 } }),
      /* @__PURE__ */ n(a, { "aria-pressed": o === "edit", onClick: () => l("edit"), children: [
        /* @__PURE__ */ i(A, { size: 14 }),
        "Editar"
      ] }),
      /* @__PURE__ */ n(a, { "aria-pressed": o === "split", onClick: () => l("split"), children: [
        /* @__PURE__ */ i(_, { size: 14 }),
        "Dividir"
      ] }),
      /* @__PURE__ */ n(a, { "aria-pressed": o === "preview", onClick: () => l("preview"), children: [
        /* @__PURE__ */ i($, { size: 14 }),
        "Prévia"
      ] })
    ] }),
    /* @__PURE__ */ n("div", { className: o === "split" ? "th-markdown-split" : "th-markdown-only", children: [
      o !== "preview" && /* @__PURE__ */ i("textarea", { ref: f, className: "th-markdown-input", "aria-label": "Conteúdo Markdown", value: d, onChange: (e) => p(e.target.value), spellCheck: !1 }),
      " ",
      o !== "edit" && /* @__PURE__ */ i("div", { className: "th-markdown-preview", "aria-label": "Prévia do conteúdo", dangerouslySetInnerHTML: { __html: v } })
    ] }),
    /* @__PURE__ */ n("div", { className: "th-editor-footer", children: [
      /* @__PURE__ */ n("span", { children: [
        d.length,
        " caracteres · Prévia com HTML sanitizado"
      ] }),
      /* @__PURE__ */ n(a, { onClick: () => x("conteudo.md", d, "text/markdown"), children: [
        /* @__PURE__ */ i(z, { size: 13 }),
        "Exportar Markdown"
      ] })
    ] })
  ] });
}
export {
  he as CodeEditorImpl,
  me as MarkdownEditorImpl,
  de as RichTextEditorImpl
};
