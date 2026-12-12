"use client";
import { jsxs as s, jsx as a } from "react/jsx-runtime";
import { useState as y, useRef as j, useEffect as z, useCallback as I } from "react";
import { useNodesState as P, useEdgesState as U, addEdge as V, ReactFlow as F, Background as q, BackgroundVariant as M, Controls as R, MiniMap as $ } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Workflow as T, Plus as W, Upload as Z, Download as H, Trash2 as K, X } from "lucide-react";
import { AdvancedButton as m, downloadFile as _ } from "../advanced.js";
function G(p) {
  if (p.length > 2e6) throw new Error("O arquivo excede o limite de 2 MB.");
  const b = JSON.parse(p);
  if (!b || typeof b != "object") throw new Error("A configuração deve ser um objeto JSON.");
  const n = b;
  if (n.version !== void 0 && n.version !== 1) throw new Error("Versão de configuração não suportada.");
  if (!Array.isArray(n.nodes) || !Array.isArray(n.edges)) throw new Error("O arquivo deve conter as listas nodes e edges.");
  if (n.nodes.length > 300 || n.edges.length > 600) throw new Error("Use um fluxo com até 300 blocos e 600 conexões.");
  const d = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Set(), f = n.nodes.map((h) => {
    if (!h || typeof h != "object") throw new Error("Bloco inválido no arquivo.");
    const o = h, c = o.position, l = o.data;
    if (typeof o.id != "string" || !o.id || o.id.length > 128 || d.has(o.id) || !l || typeof l.label != "string" || l.label.length > 500 || !c || typeof c.x != "number" || typeof c.y != "number" || !Number.isFinite(c.x) || !Number.isFinite(c.y) || o.type !== void 0 && typeof o.type != "string" || typeof o.type == "string" && !["input", "output", "default"].includes(o.type)) throw new Error("Bloco inválido ou identificador repetido.");
    return d.add(o.id), { id: o.id, type: typeof o.type == "string" ? o.type : void 0, position: { x: c.x, y: c.y }, data: { label: l.label } };
  }), x = n.edges.map((h) => {
    if (!h || typeof h != "object") throw new Error("Conexão inválida no arquivo.");
    const o = h;
    if (typeof o.id != "string" || !o.id || w.has(o.id) || typeof o.source != "string" || typeof o.target != "string" || !d.has(o.source) || !d.has(o.target) || o.source === o.target || o.label !== void 0 && typeof o.label != "string") throw new Error("Conexão inválida ou referência inexistente.");
    const c = `${o.source}\0${o.target}`;
    if (u.has(c)) throw new Error("A configuração contém conexões repetidas.");
    return w.add(o.id), u.add(c), { id: o.id, source: o.source, target: o.target, label: typeof o.label == "string" ? o.label : void 0 };
  });
  return { nodes: f, edges: x };
}
const Q = [{ id: "start", type: "input", position: { x: 180, y: 30 }, data: { label: "Contato cadastrado" } }, { id: "condition", position: { x: 180, y: 155 }, data: { label: "Validar consentimento" } }, { id: "action", position: { x: 180, y: 280 }, data: { label: "Preparar mensagem" } }, { id: "end", type: "output", position: { x: 180, y: 405 }, data: { label: "Concluir jornada" } }], Y = [{ id: "e1", source: "start", target: "condition" }, { id: "e2", source: "condition", target: "action", label: "Autorizado" }, { id: "e3", source: "action", target: "end" }];
function ne({ value: p, onChange: b }) {
  const [n, d, w] = P(p?.nodes ?? Q), [u, f, x] = U(p?.edges ?? Y), [h, o] = y(""), [c, l] = y(""), [C, B] = y("start"), [N, J] = y("condition"), [E, A] = y(!1), S = j(null), k = j(b);
  k.current = b, z(() => {
    if (p) {
      const e = { nodes: n.map(({ id: t, type: r, position: i, data: v }) => ({ id: t, type: r, position: i, data: { ...v, label: String(v.label ?? "") } })), edges: u.map(({ id: t, source: r, target: i, label: v }) => ({ id: t, source: r, target: i, label: typeof v == "string" ? v : void 0 })) };
      JSON.stringify(e) !== JSON.stringify(p) && (d(p.nodes), f(p.edges));
    }
  }, [p, d, f]), z(() => {
    k.current?.({ nodes: n.map(({ id: e, type: t, position: r, data: i }) => ({ id: e, type: t, position: r, data: { ...i, label: String(i.label ?? "") } })), edges: u.map(({ id: e, source: t, target: r, label: i }) => ({ id: e, source: t, target: r, label: typeof i == "string" ? i : void 0 })) });
  }, [n, u]);
  const D = I((e) => {
    if (!e.source || !e.target || e.source === e.target) {
      l("Escolha dois blocos diferentes para conectar.");
      return;
    }
    if (u.some((t) => t.source === e.source && t.target === e.target)) {
      l("Essa conexão já existe.");
      return;
    }
    f((t) => V({ ...e, id: crypto.randomUUID() }, t)), l("Blocos conectados.");
  }, [u, f]), g = n.find((e) => e.id === h), O = { nodes: n.map(({ id: e, type: t, position: r, data: i }) => ({ id: e, type: t, position: r, data: { ...i, label: String(i.label ?? "") } })), edges: u.map(({ id: e, source: t, target: r, label: i }) => ({ id: e, source: t, target: r, label: typeof i == "string" ? i : void 0 })) }, L = async (e) => {
    if (e)
      try {
        const t = G(await e.text());
        d(t.nodes), f(t.edges), o(""), l(`${t.nodes.length} blocos importados.`);
      } catch (t) {
        l(`Não foi possível importar: ${t.message}`);
      }
  };
  return /* @__PURE__ */ s("section", { className: "th-workflow", "aria-label": "Editor visual de fluxo", children: [
    /* @__PURE__ */ s("div", { className: "th-ad-toolbar", children: [
      /* @__PURE__ */ s("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ a(T, { size: 17 }),
        /* @__PURE__ */ a("strong", { children: "Jornada de boas vindas" })
      ] }),
      /* @__PURE__ */ s("div", { className: "th-ad-actions", children: [
        /* @__PURE__ */ s(m, { onClick: () => {
          const e = crypto.randomUUID();
          d((t) => [...t, { id: e, position: { x: 400 + t.length % 2 * 180, y: 80 + t.length % 4 * 110 }, data: { label: "Nova etapa" } }]), o(e), l("Bloco criado. Edite suas propriedades abaixo.");
        }, children: [
          /* @__PURE__ */ a(W, { size: 15 }),
          "Bloco"
        ] }),
        /* @__PURE__ */ s(m, { onClick: () => S.current?.click(), children: [
          /* @__PURE__ */ a(Z, { size: 15 }),
          "Importar"
        ] }),
        /* @__PURE__ */ s(m, { className: "th-ad-btn-primary", onClick: () => {
          _("fluxo.json", JSON.stringify({ version: 1, ...O }, null, 2)), l("Representação do fluxo exportada.");
        }, children: [
          /* @__PURE__ */ a(H, { size: 15 }),
          "Exportar"
        ] }),
        /* @__PURE__ */ a("input", { type: "file", accept: ".json,application/json", hidden: !0, ref: S, onChange: (e) => {
          L(e.target.files?.[0]), e.target.value = "";
        } })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-workflow-canvas", children: /* @__PURE__ */ s(F, { nodes: n, edges: u, onNodesChange: w, onEdgesChange: x, onConnect: D, onNodeClick: (e, t) => o(t.id), onPaneClick: () => o(""), fitView: !0, fitViewOptions: { padding: 0.25 }, minZoom: 0.3, maxZoom: 2.2, deleteKeyCode: ["Backspace", "Delete"], "aria-label": "Canvas da jornada, selecione blocos para editar", ariaLabelConfig: { "controls.ariaLabel": "Controles do fluxo", "controls.zoomIn.ariaLabel": "Aumentar zoom", "controls.zoomOut.ariaLabel": "Diminuir zoom", "controls.fitView.ariaLabel": "Ajustar à área visível", "controls.interactive.ariaLabel": "Alternar interatividade", "minimap.ariaLabel": "Mapa do fluxo", "handle.ariaLabel": "Ponto de conexão", "node.a11yDescription.default": "Pressione Enter para selecionar um bloco. Use as setas para movê lo e Delete para remover.", "node.a11yDescription.keyboardDisabled": "Pressione Enter para selecionar um bloco e Delete para remover.", "edge.a11yDescription.default": "Pressione Enter para selecionar uma conexão e Delete para remover." }, defaultEdgeOptions: { type: "smoothstep" }, children: [
      /* @__PURE__ */ a(q, { variant: M.Dots, gap: 20, size: 1, color: "var(--th-border)" }),
      /* @__PURE__ */ a(R, { showInteractive: !1 }),
      /* @__PURE__ */ a($, { nodeColor: "var(--th-brand)", maskColor: "color-mix(in srgb,var(--th-bg) 75%,transparent)", style: { width: 130, height: 90 } })
    ] }) }),
    /* @__PURE__ */ s("div", { className: "th-workflow-connection", children: [
      /* @__PURE__ */ a("span", { children: "Conectar pelo teclado" }),
      /* @__PURE__ */ s("select", { "aria-label": "Bloco de origem", value: C, onChange: (e) => B(e.target.value), children: [
        /* @__PURE__ */ a("option", { value: "", children: "Selecione a origem" }),
        n.filter((e) => e.type !== "output").map((e) => /* @__PURE__ */ a("option", { value: e.id, children: String(e.data.label) }, e.id))
      ] }),
      /* @__PURE__ */ a("span", { children: "→" }),
      /* @__PURE__ */ s("select", { "aria-label": "Bloco de destino", value: N, onChange: (e) => J(e.target.value), children: [
        /* @__PURE__ */ a("option", { value: "", children: "Selecione o destino" }),
        n.filter((e) => e.type !== "input").map((e) => /* @__PURE__ */ a("option", { value: e.id, children: String(e.data.label) }, e.id))
      ] }),
      /* @__PURE__ */ a(m, { disabled: !n.some((e) => e.id === C) || !n.some((e) => e.id === N), onClick: () => D({ source: C, target: N }), children: "Conectar" }),
      /* @__PURE__ */ a(m, { onClick: () => A(!E), children: E ? "Ocultar JSON" : "Ver JSON" })
    ] }),
    g && /* @__PURE__ */ s("div", { className: "th-workflow-properties", children: [
      /* @__PURE__ */ s("label", { children: [
        "Nome do bloco",
        /* @__PURE__ */ a("input", { value: String(g.data.label ?? ""), onChange: (e) => d((t) => t.map((r) => r.id === g.id ? { ...r, data: { ...r.data, label: e.target.value } } : r)) })
      ] }),
      /* @__PURE__ */ s("label", { children: [
        "Tipo",
        /* @__PURE__ */ s("select", { value: g.type ?? "default", onChange: (e) => {
          const t = e.target.value;
          d((r) => r.map((i) => i.id === g.id ? { ...i, type: t } : i)), f((r) => r.filter((i) => !(t === "input" && i.target === g.id) && !(t === "output" && i.source === g.id)));
        }, children: [
          /* @__PURE__ */ a("option", { value: "input", children: "Entrada" }),
          /* @__PURE__ */ a("option", { value: "default", children: "Etapa" }),
          /* @__PURE__ */ a("option", { value: "output", children: "Saída" })
        ] })
      ] }),
      /* @__PURE__ */ s(m, { onClick: () => {
        d((e) => e.filter((t) => t.id !== g.id)), f((e) => e.filter((t) => t.source !== g.id && t.target !== g.id)), o(""), l("Bloco e suas conexões removidos.");
      }, children: [
        /* @__PURE__ */ a(K, { size: 15 }),
        "Excluir bloco"
      ] }),
      /* @__PURE__ */ a(m, { "aria-label": "Fechar propriedades", onClick: () => o(""), children: /* @__PURE__ */ a(X, { size: 15 }) })
    ] }),
    E && /* @__PURE__ */ a("pre", { className: "th-workflow-json", style: { padding: 20, maxHeight: 240, overflow: "auto", fontSize: 11 }, children: JSON.stringify(O, null, 2) }),
    /* @__PURE__ */ a("p", { className: "th-ad-note", children: "Editor de representação visual. O fluxo não executa ações nem envia mensagens. Delete remove a seleção." }),
    /* @__PURE__ */ a("p", { className: "th-ad-status", role: "status", children: c })
  ] });
}
export {
  ne as WorkflowCanvasImpl
};
