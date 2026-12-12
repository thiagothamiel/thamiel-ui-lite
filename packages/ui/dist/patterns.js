"use client";
import { jsx as e, jsxs as a, Fragment as E } from "react/jsx-runtime";
import { useState as h, useRef as ie, useEffect as oe } from "react";
import { Select as I, TextField as P, Button as d, Icon as v, Alert as Q, EmptyState as ce, Badge as w, Avatar as Z, Card as B, Progress as Y, Dialog as j, Tabs as se, TextArea as le, Drawer as Ee } from "./core.js";
import { CodeEditor as Pe, CodeBlock as ke, JSONViewer as xe, DataTable as ae, WorkflowCanvas as Te, DescriptionList as pe, Metric as _, Timeline as Ne, evaluateFilter as qe, FilterBuilder as Oe, FileExplorer as Me, Chart as Se } from "./advanced.js";
import { Illustration as K } from "./illustrations.js";
import { useLocalState as $, PageHeader as F, DemoNotice as V, Section as J, downloadText as ee, csvText as de, Toolbar as ne, Brand as fe, navigateTemplate as U, AppShell as we } from "./layouts.js";
import { ProductScene as Re, demoPlans as ge, integrationItems as De } from "./marketing.js";
const H = () => typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : `demo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, he = (r) => r.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function re(r, t, i, s) {
  const [n, p] = $(i, s), l = r ?? n;
  return [l, (u) => {
    const c = typeof u == "function" ? u(l) : u;
    r === void 0 && p(c), t?.(c);
  }];
}
function W({ children: r }) {
  return r ? /* @__PURE__ */ a("p", { className: "th-pattern-feedback", role: "status", children: [
    /* @__PURE__ */ e(v, { name: "checkCircle", size: 15 }),
    r
  ] }) : null;
}
function X({ status: r }) {
  const t = /ativo|conclu|entregue|enviada|paga|conectado|sucesso/i.test(r) ? "success" : /falha|erro|revog|bloque/i.test(r) ? "danger" : /andamento|fila|agendad|pendente/i.test(r) ? "warning" : "neutral";
  return /* @__PURE__ */ e(w, { tone: t, children: r });
}
const Ie = [
  { id: "assistente", name: "Começar com uma ideia", description: "Um rascunho para ganhar ritmo.", illustration: "start", color: "violet" },
  { id: "email", name: "Email", description: "Uma mensagem com espaço para contar.", illustration: "mail", color: "mint" },
  { id: "sms", name: "SMS", description: "O essencial, no momento certo.", illustration: "contacts", color: "lavender" },
  { id: "whatsapp", name: "WhatsApp", description: "Mais proximidade em cada conversa.", illustration: "team", color: "peach", premium: !0 },
  { id: "push", name: "Notificação", description: "Um lembrete que faz sentido.", illustration: "reports", color: "sand", premium: !0 },
  { id: "form", name: "Formulário", description: "O início de uma nova conexão.", illustration: "forms", color: "blue" }
];
function $e({ onChoose: r, title: t = "Campanhas", showHeader: i = !0 }) {
  const s = (n) => {
    try {
      localStorage.setItem("th-demo-campaign-channel", n);
    } catch {
    }
    r ? r(n) : U(n === "form" ? "T15" : "T12");
  };
  return /* @__PURE__ */ a("div", { className: "th-campaign-start", children: [
    i && /* @__PURE__ */ e(F, { title: t, actions: /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => U("T11"), children: "Ver campanhas de exemplo " }) }),
    /* @__PURE__ */ a("div", { className: "th-campaign-welcome", children: [
      /* @__PURE__ */ e("span", { className: "th-welcome-flower", "aria-hidden": "true", children: "✳" }),
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "CADA MENSAGEM É UM COMEÇO" }),
      /* @__PURE__ */ a("h2", { children: [
        "Suas próximas conexões",
        /* @__PURE__ */ e("br", {}),
        "estão mais perto."
      ] }),
      /* @__PURE__ */ a("p", { children: [
        "Escolha como você quer conversar com as pessoas.",
        /* @__PURE__ */ e("br", {}),
        " ",
        /* @__PURE__ */ e("strong", { children: "A gente cuida do espaço para a sua ideia." })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-channel-grid", children: Ie.map((n) => /* @__PURE__ */ a("button", { className: `th-channel-card th-channel-${n.color}`, onClick: () => s(n.id), children: [
      /* @__PURE__ */ a("span", { className: "th-channel-illustration", children: [
        /* @__PURE__ */ e(K, { name: n.illustration, size: 125 }),
        n.id === "sms" && /* @__PURE__ */ e("span", { className: "th-channel-symbol", "aria-hidden": "true", children: "•••" }),
        n.id === "whatsapp" && /* @__PURE__ */ e("span", { className: "th-channel-symbol", "aria-hidden": "true", children: /* @__PURE__ */ e(v, { name: "message", size: 30 }) })
      ] }),
      /* @__PURE__ */ a("span", { className: "th-channel-name", children: [
        n.name,
        n.premium && /* @__PURE__ */ e("span", { className: "th-premium-mark", title: "Recurso de plano demonstrativo", children: /* @__PURE__ */ e(v, { name: "star", size: 12 }) })
      ] }),
      /* @__PURE__ */ e("small", { children: n.description })
    ] }, n.id)) }),
    /* @__PURE__ */ a("div", { className: "th-campaign-help", children: [
      /* @__PURE__ */ e(v, { name: "circle-help", size: 16 }),
      /* @__PURE__ */ e("span", { children: "Está só explorando? Todos os canais abrem uma experiência demonstrativa." })
    ] })
  ] });
}
const Ce = [
  { id: "ca1", name: "Uma boa notícia para começar dezembro", channel: "Email", status: "Enviada", audience: 1240, opens: "38,4%", date: "10 dez 2026" },
  { id: "ca2", name: "Um convite para o nosso próximo encontro", channel: "Email", status: "Agendada", audience: 860, opens: "—", date: "15 dez 2026" },
  { id: "ca3", name: "Novidades da Casa Horizonte", channel: "WhatsApp", status: "Rascunho", audience: 360, opens: "—", date: "12 dez 2026" },
  { id: "ca4", name: "Obrigado por fazer parte da nossa história", channel: "Email", status: "Enviada", audience: 980, opens: "42,1%", date: "08 dez 2026" },
  { id: "ca5", name: "Seu próximo encontro está confirmado", channel: "SMS", status: "Enviada", audience: 74, opens: "—", date: "06 dez 2026" },
  { id: "ca6", name: "Ideias para um novo ciclo", channel: "Email", status: "Rascunho", audience: 0, opens: "—", date: "11 dez 2026" },
  { id: "ca7", name: "Uma conversa rápida sobre suas preferências", channel: "Email", status: "Enviada", audience: 540, opens: "31,6%", date: "04 dez 2026" },
  { id: "ca8", name: "Você já conhece nosso novo espaço?", channel: "WhatsApp", status: "Agendada", audience: 220, opens: "—", date: "18 dez 2026" }
];
function Ve({ campaigns: r, onChange: t, onCreate: i = () => U("T12") }) {
  const [s, n] = re(r, t, "th-demo-campaigns", Ce), [p, l] = h("Todas"), [u, c] = h("Todos"), [b, o] = h(null), [x, y] = h(""), A = s.filter((N) => (p === "Todas" || N.status === p) && (u === "Todos" || N.channel === u));
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Campanhas", description: "Suas mensagens, organizadas do primeiro rascunho ao resultado.", actions: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => ee("campanhas-demo.csv", de(s), "text/csv;charset=utf-8"), children: [
        /* @__PURE__ */ e(v, { name: "download", size: 16 }),
        "Exportar"
      ] }),
      /* @__PURE__ */ a(d, { onClick: i, children: [
        /* @__PURE__ */ e(v, { name: "plus", size: 16 }),
        "Criar campanha"
      ] })
    ] }) }),
    /* @__PURE__ */ e(V, {}),
    /* @__PURE__ */ e(se, { value: p, onValueChange: l, items: ["Todas", "Rascunho", "Agendada", "Enviada"].map((N) => ({ value: N, label: N === "Todas" ? "Todas as campanhas" : N, count: N === "Todas" ? s.length : s.filter((k) => k.status === N).length })) }),
    /* @__PURE__ */ e(ne, { trailing: /* @__PURE__ */ a("span", { className: "th-subtle-count", children: [
      A.length,
      " campanhas"
    ] }), children: /* @__PURE__ */ e(I, { label: "Canal", value: u, onChange: (N) => c(N.target.value), options: ["Todos", "Email", "SMS", "WhatsApp"].map((N) => ({ value: N, label: N === "Todos" ? "Todos os canais" : N })) }) }),
    /* @__PURE__ */ e(ae, { data: A, title: "Campanhas", pageSize: 6, onRowClick: o, columns: [{ key: "name", label: "Campanha", render: (N) => /* @__PURE__ */ a("div", { className: "th-record-name", children: [
      /* @__PURE__ */ e("span", { className: "th-record-icon", children: /* @__PURE__ */ e(v, { name: N.channel === "Email" ? "mail" : "message", size: 18 }) }),
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: N.name }),
        /* @__PURE__ */ e("small", { children: N.channel })
      ] })
    ] }) }, { key: "status", label: "Status", render: (N) => /* @__PURE__ */ e(X, { status: N.status }) }, { key: "audience", label: "Contatos", render: (N) => N.audience.toLocaleString("pt-BR") }, { key: "opens", label: "Abertura" }, { key: "date", label: "Última atividade" }, { key: "action", label: "Ações", sortable: !1, render: (N) => /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": `Abrir ${N.name}`, onClick: (k) => {
      k.stopPropagation(), o(N);
    } }) }] }),
    /* @__PURE__ */ e(W, { children: x }),
    /* @__PURE__ */ e(j, { open: !!b, onOpenChange: (N) => !N && o(null), title: b?.name ?? "Campanha", description: "Resumo demonstrativo da campanha.", children: b && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e(pe, { items: [{ label: "Canal", value: b.channel }, { label: "Status", value: /* @__PURE__ */ e(X, { status: b.status }) }, { label: "Contatos", value: b.audience }, { label: "Abertura", value: b.opens }] }),
      /* @__PURE__ */ a("div", { className: "th-inline-actions", children: [
        /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => {
          const N = { ...b, id: H(), name: `${b.name} (cópia)`, status: "Rascunho", opens: "—" };
          n([...s, N]), o(null), y("Campanha duplicada como rascunho local.");
        }, children: [
          /* @__PURE__ */ e(v, { name: "copy", size: 16 }),
          "Duplicar"
        ] }),
        b.status === "Agendada" && /* @__PURE__ */ e(d, { variant: "secondary", onClick: () => {
          n(s.map((N) => N.id === b.id ? { ...N, status: "Rascunho" } : N)), o(null), y("Agendamento demonstrativo cancelado.");
        }, children: "Voltar para rascunho" }),
        /* @__PURE__ */ e(d, { variant: "danger", onClick: () => {
          n(s.filter((N) => N.id !== b.id)), o(null), y("Campanha removida somente da demonstração.");
        }, children: "Remover exemplo" })
      ] })
    ] }) })
  ] });
}
function ye({ value: r, onChange: t, onSubmit: i }) {
  const [s, n] = re(r, t, "th-demo-composer", `Olá, {{nome}}!

Temos uma novidade para compartilhar com você. Nossa próxima conversa começa com uma boa ideia.

Até logo,
Equipe Aurora`), [p, l] = h(!1), [u, c] = h([]), [b, o] = h(""), x = ie(null);
  return /* @__PURE__ */ a("div", { className: "th-message-composer", children: [
    /* @__PURE__ */ a("div", { className: "th-message-composer-toolbar", children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e(v, { name: "mail", size: 18 }),
        "Sua mensagem"
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => n(`${s} {{nome}}`), children: "Inserir nome" }),
        /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => x.current?.click(), children: [
          /* @__PURE__ */ e(v, { name: "file", size: 16 }),
          "Anexo"
        ] }),
        /* @__PURE__ */ a(d, { variant: "secondary", size: "sm", onClick: () => l(!p), children: [
          /* @__PURE__ */ e(v, { name: "eye", size: 16 }),
          p ? "Editar" : "Prévia"
        ] })
      ] })
    ] }),
    p ? /* @__PURE__ */ a("div", { className: "th-message-preview", children: [
      /* @__PURE__ */ e("span", { children: "PRÉVIA PARA MARINA" }),
      /* @__PURE__ */ e("p", { children: s.replaceAll("{{nome}}", "Marina") })
    ] }) : /* @__PURE__ */ e(le, { label: "Conteúdo da mensagem", value: s, rows: 9, onChange: (y) => n(y.target.value), placeholder: "O que você quer contar?" }),
    /* @__PURE__ */ e("input", { type: "file", multiple: !0, ref: x, hidden: !0, onChange: (y) => {
      c([...u, ...Array.from(y.target.files ?? []).map((A) => A.name)]), y.target.value = "";
    } }),
    u.length > 0 && /* @__PURE__ */ e("div", { className: "th-attachment-list", children: u.map((y, A) => /* @__PURE__ */ a("span", { children: [
      /* @__PURE__ */ e(v, { name: "file", size: 14 }),
      y,
      /* @__PURE__ */ e("button", { "aria-label": `Remover ${y}`, onClick: () => c(u.filter((N, k) => k !== A)), children: /* @__PURE__ */ e(v, { name: "x", size: 12 }) })
    ] }, `${y}-${A}`)) }),
    /* @__PURE__ */ a("div", { className: "th-message-composer-bottom", children: [
      /* @__PURE__ */ a("small", { children: [
        s.length,
        " caracteres • Anexos demonstram apenas a seleção local."
      ] }),
      /* @__PURE__ */ a(d, { onClick: () => {
        if (s.trim().length < 10) {
          o("Escreva uma mensagem com pelo menos 10 caracteres.");
          return;
        }
        o("Mensagem validada e salva no rascunho local."), i?.(s);
      }, children: [
        "Salvar mensagem",
        /* @__PURE__ */ e(v, { name: "check", size: 16 })
      ] })
    ] }),
    /* @__PURE__ */ e(W, { children: b })
  ] });
}
function Ue({ onComplete: r }) {
  const [t, i] = $("th-demo-campaign-draft", { name: "", channel: "Email", subject: "", audience: "Todos os contatos", message: `Olá, {{nome}}!

Temos uma novidade para compartilhar com você. Vamos conversar?`, date: "", tags: "" }), [s, n] = h(0), [p, l] = h(""), [u, c] = h(!1), [b, o] = $("th-demo-campaigns", Ce), [x, y] = h(!1), A = () => {
    if (s === 0 && t.name.trim().length < 3) {
      l("Dê um nome de pelo menos 3 caracteres para sua campanha.");
      return;
    }
    if (s === 1 && (t.message.trim().length < 10 || t.channel === "Email" && !t.subject.trim())) {
      l("Preencha o assunto e escreva sua mensagem para continuar.");
      return;
    }
    l(""), n(Math.min(2, s + 1));
  }, N = () => {
    const k = { id: H(), name: t.name, channel: t.channel, status: t.date ? "Agendada" : "Rascunho", audience: t.audience === "Clientes" ? 8 : 24, opens: "—", date: t.date || "Agora" };
    o([...b, k]), c(!0), r?.(k);
  };
  return u ? /* @__PURE__ */ a("div", { className: "th-completion", children: [
    /* @__PURE__ */ e(K, { name: "mail", size: 190 }),
    /* @__PURE__ */ e(w, { tone: "success", children: "Tudo pronto" }),
    /* @__PURE__ */ e("h1", { children: "Sua ideia já tem um lugar." }),
    /* @__PURE__ */ e("p", { children: "A campanha foi salva na demonstração. Nenhuma mensagem foi enviada." }),
    /* @__PURE__ */ e(d, { onClick: () => U("T11"), children: "Ver minhas campanhas " })
  ] }) : /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Criar campanha", description: "Prepare cada detalhe. Uma boa conversa merece esse cuidado.", actions: /* @__PURE__ */ e(d, { variant: "ghost", onClick: () => U("T11"), children: "Voltar para campanhas" }) }),
    /* @__PURE__ */ e(V, { children: "Criação local. Esta demonstração não envia mensagens ou agenda disparos reais." }),
    /* @__PURE__ */ a("div", { className: "th-campaign-editor-layout", children: [
      /* @__PURE__ */ a("aside", { className: "th-editor-steps", children: [
        ["Dê forma à ideia", "Escreva a mensagem", "Revise com calma"].map((k, O) => /* @__PURE__ */ a("button", { className: s === O ? "th-current" : "", disabled: O > s, onClick: () => n(O), children: [
          /* @__PURE__ */ e("span", { children: O < s ? /* @__PURE__ */ e(v, { name: "check", size: 15 }) : O + 1 }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("strong", { children: k }),
            /* @__PURE__ */ e("small", { children: ["Nome, canal e público", "Conteúdo e personalização", "Um último olhar antes de salvar"][O] })
          ] })
        ] }, k)),
        /* @__PURE__ */ a("div", { className: "th-editor-tip", children: [
          /* @__PURE__ */ e(K, { name: "start", size: 100 }),
          /* @__PURE__ */ e("p", { children: "Clareza é um bom começo para qualquer mensagem." })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-editor-form", children: [
        s === 0 ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Qual é a ideia?" }),
          /* @__PURE__ */ e(P, { label: "Nome da campanha", value: t.name, onChange: (k) => i({ ...t, name: k.target.value }), placeholder: "Uma boa notícia para dezembro", hint: "Esse nome ajuda sua equipe a encontrar a campanha.", maxLength: 100, required: !0 }),
          /* @__PURE__ */ a("div", { className: "th-form-grid", children: [
            /* @__PURE__ */ e(I, { label: "Canal", value: t.channel, onChange: (k) => i({ ...t, channel: k.target.value }), options: ["Email", "SMS", "WhatsApp", "Notificação"].map((k) => ({ value: k, label: k })) }),
            /* @__PURE__ */ e(I, { label: "Público", value: t.audience, onChange: (k) => i({ ...t, audience: k.target.value }), options: ["Todos os contatos", "Clientes", "Novos contatos"].map((k) => ({ value: k, label: k })) })
          ] }),
          /* @__PURE__ */ e(P, { label: "Tags", value: t.tags, onChange: (k) => i({ ...t, tags: k.target.value }), placeholder: "Ex.: novidades, dezembro", hint: "Separe as tags por vírgula." })
        ] }) : s === 1 ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "O que você quer contar?" }),
          t.channel === "Email" && /* @__PURE__ */ e(P, { label: "Assunto do email", value: t.subject, onChange: (k) => i({ ...t, subject: k.target.value }), placeholder: "Uma novidade que tem a ver com você", required: !0 }),
          /* @__PURE__ */ e(ye, { value: t.message, onChange: (k) => i({ ...t, message: k }) }),
          /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => y(!0), children: [
            /* @__PURE__ */ e(v, { name: "eye", size: 16 }),
            "Ver mensagem de teste"
          ] })
        ] }) : /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Está tudo como você imaginou?" }),
          /* @__PURE__ */ e(pe, { items: [{ label: "Campanha", value: t.name }, { label: "Canal", value: t.channel }, { label: "Público", value: t.audience }, { label: "Assunto", value: t.subject || "Não se aplica" }] }),
          /* @__PURE__ */ e("div", { className: "th-review-message", children: t.message.replaceAll("{{nome}}", "Marina") }),
          /* @__PURE__ */ e(P, { type: "datetime-local", label: "Data demonstrativa (opcional)", value: t.date, onChange: (k) => i({ ...t, date: k.target.value }), hint: "A data muda o status local. Nenhum disparo será agendado." })
        ] }),
        p && /* @__PURE__ */ e(Q, { tone: "danger", children: p }),
        /* @__PURE__ */ a("div", { className: "th-editor-form-actions", children: [
          /* @__PURE__ */ e(d, { variant: "secondary", disabled: s === 0, onClick: () => {
            l(""), n(s - 1);
          }, children: "Voltar" }),
          /* @__PURE__ */ a(d, { onClick: s === 2 ? N : A, children: [
            s === 2 ? "Salvar campanha demo" : "Continuar",
            s === 2 && /* @__PURE__ */ e(v, { name: "check", size: 17 })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(j, { open: x, onOpenChange: y, title: t.subject || "Mensagem de teste", description: "Prévia local para Marina. Nenhum envio realizado.", children: /* @__PURE__ */ e("div", { className: "th-review-message", children: t.message.replaceAll("{{nome}}", "Marina") }) })
  ] });
}
const Fe = ["Marina Oliveira", "Gabriel Mendes", "Clara Santos", "Rafael Lima", "Beatriz Costa", "Lucas Ferreira", "Camila Rocha", "Pedro Martins", "Juliana Dias", "André Ribeiro", "Fernanda Alves", "Bruno Carvalho", "Isabela Nunes", "Felipe Moreira", "Luana Barros", "Renato Cardoso", "Amanda Souza", "Diego Monteiro", "Letícia Gomes", "Gustavo Pires", "Carolina Reis", "Eduardo Melo", "Patrícia Teixeira", "Vitor Azevedo"], ue = Fe.map((r, t) => ({ id: `ct${t + 1}`, name: r, email: `${r.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(" ", ".")}@exemplo.test`, company: ["Estúdio Ponto", "Casa Horizonte", "Oficina Clara", "Aurora Design", "Ateliê Margem", "Órbita Criativa"][t % 6], status: t % 7 === 0 ? "Pendente" : t % 11 === 0 ? "Inativo" : "Ativo", tags: t % 3 === 0 ? "Cliente" : t % 3 === 1 ? "Newsletter" : "Novo contato", source: t % 3 === 0 ? "Importação" : t % 3 === 1 ? "Formulário" : "Cadastro manual", date: `${String(12 - t % 10).padStart(2, "0")} dez 2026`, phone: "(11) 00000-0000" }));
function Le({ contacts: r, onChange: t, onSelect: i }) {
  const [s, n] = re(r, t, "th-demo-contacts", ue), [p, l] = h("all"), [u, c] = h(!1), [b, o] = h({ id: "contacts", condition: "and", rules: [{ id: "status", field: "status", operator: "equals", value: "Ativo" }] }), [x, y] = h(null), [A, N] = h(!1), [k, O] = h(!1), [M, R] = h([]), [S, D] = h(""), G = s.filter((C) => (p === "all" || p === "customers" && C.tags.includes("Cliente") || p === "new" && C.tags.includes("Novo")) && (!x || qe(x, C))), g = (C) => {
    try {
      localStorage.setItem("th-demo-selected-contact", C.id);
    } catch {
    }
    i ? i(C) : U("T14");
  }, z = (C) => {
    C.preventDefault();
    const f = new FormData(C.currentTarget), q = String(f.get("email") ?? "").trim();
    if (s.some((m) => m.email.toLowerCase() === q.toLowerCase())) {
      D("Esse email já está na base demonstrativa.");
      return;
    }
    n([...s, { id: H(), name: String(f.get("name") ?? ""), email: q, company: String(f.get("company") ?? ""), status: "Ativo", tags: "Novo contato", source: "Cadastro manual", date: "Agora", phone: "(11) 00000-0000" }]), N(!1), D("Contato adicionado à base demonstrativa.");
  };
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Contatos", description: "Pessoas, histórias e o contexto para a próxima conversa.", actions: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => O(!0), children: [
        /* @__PURE__ */ e(v, { name: "upload", size: 16 }),
        "Importar contatos"
      ] }),
      /* @__PURE__ */ a(d, { onClick: () => N(!0), children: [
        /* @__PURE__ */ e(v, { name: "plus", size: 16 }),
        "Criar contato"
      ] })
    ] }) }),
    /* @__PURE__ */ a("div", { className: "th-contact-summary", children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: s.length }),
        " contatos na sua base"
      ] }),
      /* @__PURE__ */ e("span", { className: "th-summary-dot" }),
      /* @__PURE__ */ a("span", { children: [
        s.filter((C) => C.status === "Ativo").length,
        " ativos"
      ] }),
      /* @__PURE__ */ e("span", { className: "th-demo-inline", children: "Dados demonstrativos" })
    ] }),
    /* @__PURE__ */ e(se, { value: p, onValueChange: l, items: [{ value: "all", label: "Todos os contatos", count: s.length }, { value: "customers", label: "Clientes", count: s.filter((C) => C.tags.includes("Cliente")).length }, { value: "new", label: "Novos contatos", count: s.filter((C) => C.tags.includes("Novo")).length }] }),
    /* @__PURE__ */ a(ne, { trailing: /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => ee("contatos-demo.csv", de(M.length ? s.filter((C) => M.includes(C.id)) : G, ["name", "email", "company", "status", "tags"]), "text/csv;charset=utf-8"), children: [
      /* @__PURE__ */ e(v, { name: "download", size: 15 }),
      "Exportar ",
      M.length ? "seleção" : "lista"
    ] }), children: [
      /* @__PURE__ */ a(d, { variant: "secondary", size: "sm", onClick: () => c(!0), children: [
        /* @__PURE__ */ e(v, { name: "filter", size: 15 }),
        "Adicionar filtro ",
        x && /* @__PURE__ */ e(w, { tone: "brand", children: "Ativo" })
      ] }),
      x && /* @__PURE__ */ a("button", { className: "th-filter-chip", onClick: () => y(null), children: [
        "Filtro aplicado ",
        /* @__PURE__ */ e(v, { name: "x", size: 13 })
      ] }),
      M.length > 0 && /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ a(w, { tone: "brand", children: [
          M.length,
          " selecionados"
        ] }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => {
          n(s.map((C) => M.includes(C.id) ? { ...C, tags: C.tags.includes("Cliente") ? C.tags : `${C.tags}, Cliente` } : C)), D("Tag Cliente adicionada aos contatos selecionados.");
        }, children: "Marcar como cliente" })
      ] })
    ] }),
    /* @__PURE__ */ e(ae, { title: "Contatos", data: G, onRowClick: g, onSelectionChange: R, pageSize: 8, columns: [{ key: "name", label: "Contato", render: (C) => /* @__PURE__ */ a("div", { className: "th-record-name", children: [
      /* @__PURE__ */ e(Z, { name: C.name, size: "sm" }),
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: C.name }),
        /* @__PURE__ */ e("small", { children: C.email })
      ] })
    ] }) }, { key: "company", label: "Empresa" }, { key: "status", label: "Status", render: (C) => /* @__PURE__ */ e(w, { tone: C.status === "Ativo" ? "success" : C.status === "Pendente" ? "warning" : "neutral", dot: !0, children: C.status }) }, { key: "tags", label: "Tags", render: (C) => /* @__PURE__ */ e("div", { className: "th-tags-cell", children: C.tags.split(",").slice(0, 2).map((f) => /* @__PURE__ */ e(w, { children: f.trim() }, f)) }) }, { key: "source", label: "Origem" }, { key: "date", label: "Adicionado em" }, { key: "details", label: "", sortable: !1, render: (C) => /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": `Ver ${C.name}`, onClick: (f) => {
      f.stopPropagation(), g(C);
    } }) }] }),
    /* @__PURE__ */ e(W, { children: S }),
    /* @__PURE__ */ e(Ee, { open: u, onOpenChange: c, title: "Encontre os contatos certos", description: "Combine condições para explorar sua base demonstrativa.", children: /* @__PURE__ */ e(Oe, { value: b, onChange: o, fields: [{ key: "name", label: "Nome" }, { key: "email", label: "Email" }, { key: "company", label: "Empresa" }, { key: "status", label: "Status" }, { key: "tags", label: "Tags" }], onApply: (C) => {
      y(C), c(!1);
    } }) }),
    /* @__PURE__ */ e(j, { open: A, onOpenChange: N, title: "Um novo contato", description: "Use dados fictícios. O cadastro fica apenas neste navegador.", children: /* @__PURE__ */ a("form", { onSubmit: z, className: "th-form-stack", children: [
      /* @__PURE__ */ e(P, { label: "Nome completo", name: "name", required: !0, placeholder: "Marina Costa" }),
      /* @__PURE__ */ e(P, { label: "Email", name: "email", type: "email", required: !0, placeholder: "marina@exemplo.test" }),
      /* @__PURE__ */ e(P, { label: "Empresa", name: "company", placeholder: "Estúdio Aurora" }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Criar contato" })
    ] }) }),
    /* @__PURE__ */ e(j, { open: k, onOpenChange: O, title: "Importar contatos", children: /* @__PURE__ */ e(Ae, { onImport: (C) => {
      const f = C.filter((q) => q.email && !s.some((m) => m.email === q.email)).map((q) => ({ id: H(), name: q.name || "Contato importado", email: q.email, company: q.company || "", status: "Ativo", tags: "Importado", source: "Importação", date: "Agora", phone: "(11) 00000-0000" }));
      n([...s, ...f]), D(`${f.length} contatos adicionados à demonstração.`);
    } }) })
  ] });
}
function je({ contact: r, onChange: t }) {
  const [i, s] = $("th-demo-contacts", ue), [n, p] = h(null);
  oe(() => {
    try {
      p(localStorage.getItem("th-demo-selected-contact"));
    } catch {
    }
  }, []);
  const l = r ?? i.find((z) => z.id === n) ?? i[0] ?? ue[0], [u, c] = h("overview"), [b, o] = h(!1), [x, y] = h(!1), [A, N] = h(""), [k, O] = $("th-demo-contact-notes", []), [M, R] = h(""), [S, D] = h("30"), G = (z) => {
    r || s(i.map((C) => C.id === z.id ? z : C)), t?.(z);
  }, g = [{ id: "e1", title: "Abriu a campanha de dezembro", description: "Uma boa notícia para começar dezembro", time: "10 dez, 10:42", status: "success" }, { id: "e2", title: "Preferências atualizadas", description: "Interesse em novidades e eventos.", time: "08 dez, 15:18" }, { id: "e3", title: "Contato adicionado à base", description: `Origem: ${l.source}`, time: "03 dez, 09:30" }];
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e("button", { className: "th-back-link", onClick: () => U("T13"), children: "Todos os contatos" }),
    /* @__PURE__ */ a("div", { className: "th-contact-profile-header", children: [
      /* @__PURE__ */ e(Z, { name: l.name, size: 68 }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("h1", { children: l.name }),
        /* @__PURE__ */ e("p", { children: l.email }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(X, { status: l.status }),
          /* @__PURE__ */ e(w, { children: l.company })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-profile-actions", children: [
        /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => o(!0), children: [
          /* @__PURE__ */ e(v, { name: "pencil", size: 16 }),
          "Editar"
        ] }),
        /* @__PURE__ */ a(d, { onClick: () => y(!0), children: [
          /* @__PURE__ */ e(v, { name: "mail", size: 16 }),
          "Nova mensagem"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(V, {}),
    /* @__PURE__ */ e(se, { value: u, onValueChange: c, items: [{ value: "overview", label: "Visão geral" }, { value: "history", label: "Histórico" }, { value: "notes", label: "Notas", count: k.filter((z) => z.contactId === l.id).length }, { value: "preferences", label: "Preferências" }] }),
    u === "overview" && /* @__PURE__ */ a("div", { className: "th-detail-grid", children: [
      /* @__PURE__ */ e(B, { className: "th-detail-card", children: /* @__PURE__ */ e(J, { title: "Informações do contato", action: /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => o(!0), "aria-label": "Editar informações", children: /* @__PURE__ */ e(v, { name: "pencil", size: 15 }) }), children: /* @__PURE__ */ e(pe, { columns: 1, items: [{ label: "Nome", value: l.name }, { label: "Email", value: l.email }, { label: "Empresa", value: l.company || "Não informada" }, { label: "Telefone fictício", value: l.phone }, { label: "Origem", value: l.source }, { label: "Tags", value: l.tags.split(",").map((z) => /* @__PURE__ */ e(w, { children: z.trim() }, z)) }] }) }) }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("div", { className: "th-metric-grid th-metric-grid-3", children: [
          /* @__PURE__ */ e(_, { label: "Campanhas recebidas", value: "12" }),
          /* @__PURE__ */ e(_, { label: "Taxa de abertura", value: "41,7%", change: "8,2 pontos" }),
          /* @__PURE__ */ e(_, { label: "Última interação", value: "Há 2 dias" })
        ] }),
        /* @__PURE__ */ e(B, { className: "th-detail-card", children: /* @__PURE__ */ e(J, { title: "Uma história em movimento", action: /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => c("history"), children: "Ver histórico" }), children: /* @__PURE__ */ e(Ne, { items: g }) }) })
      ] })
    ] }),
    u === "history" && /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(I, { label: "Período", value: S, onChange: (z) => D(z.target.value), options: [{ value: "7", label: "Últimos 7 dias" }, { value: "30", label: "Últimos 30 dias" }] }) }),
      /* @__PURE__ */ e(B, { className: "th-detail-card", children: /* @__PURE__ */ e(Ne, { items: S === "7" ? g.slice(0, 2) : g }) })
    ] }),
    u === "notes" && /* @__PURE__ */ a("div", { className: "th-notes-layout", children: [
      /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (z) => {
        z.preventDefault(), A.trim() && (O([...k, { id: H(), contactId: l.id, text: A }]), N(""));
      }, children: [
        /* @__PURE__ */ e(le, { label: "Uma informação para a próxima conversa", placeholder: "O que a equipe precisa saber?", value: A, onChange: (z) => N(z.target.value), required: !0, rows: 4 }),
        /* @__PURE__ */ e(d, { type: "submit", children: "Adicionar nota" })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        k.filter((z) => z.contactId === l.id).map((z) => /* @__PURE__ */ a(B, { className: "th-note-card", children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e(Z, { name: "Marina Costa", size: "sm" }),
            /* @__PURE__ */ a("span", { children: [
              "Marina Costa",
              /* @__PURE__ */ e("small", { children: "Nota local" })
            ] }),
            /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": "Remover nota", onClick: () => O(k.filter((C) => C.id !== z.id)), children: /* @__PURE__ */ e(v, { name: "trash", size: 15 }) })
          ] }),
          /* @__PURE__ */ e("p", { children: z.text })
        ] }, z.id)),
        !k.some((z) => z.contactId === l.id) && /* @__PURE__ */ e(ce, { compact: !0, title: "Contexto que faz diferença", description: "Adicione uma nota para ajudar na próxima conversa." })
      ] })
    ] }),
    u === "preferences" && /* @__PURE__ */ e(Be, { name: l.name, onSave: () => R("Preferências atualizadas somente na demonstração.") }),
    /* @__PURE__ */ e(W, { children: M }),
    /* @__PURE__ */ e(j, { open: b, onOpenChange: o, title: "Editar contato", children: /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (z) => {
      z.preventDefault();
      const C = new FormData(z.currentTarget);
      G({ ...l, name: String(C.get("name")), email: String(C.get("email")), company: String(C.get("company")), tags: String(C.get("tags")) }), o(!1), R("Contato atualizado localmente.");
    }, children: [
      /* @__PURE__ */ e(P, { name: "name", label: "Nome", defaultValue: l.name, required: !0 }),
      /* @__PURE__ */ e(P, { name: "email", label: "Email", type: "email", defaultValue: l.email, required: !0 }),
      /* @__PURE__ */ e(P, { name: "company", label: "Empresa", defaultValue: l.company }),
      /* @__PURE__ */ e(P, { name: "tags", label: "Tags", defaultValue: l.tags, hint: "Separe por vírgula." }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Salvar alterações" })
    ] }) }),
    /* @__PURE__ */ e(j, { open: x, onOpenChange: y, title: `Mensagem para ${l.name}`, description: "Apenas rascunho local. Nenhum envio será realizado.", children: /* @__PURE__ */ e(ye, { onSubmit: () => {
      y(!1), R("Rascunho demonstrativo salvo.");
    } }) })
  ] });
}
function Be({ name: r, onSave: t }) {
  const [i, s] = $(`th-demo-preferences-${r}`, { email: !0, sms: !1, whatsapp: !0 });
  return /* @__PURE__ */ e(B, { className: "th-detail-card", children: /* @__PURE__ */ a(J, { title: "Preferências de comunicação", description: "Escolhas demonstrativas. O consentimento real deve ser registrado pelo seu produto.", children: [
    /* @__PURE__ */ e("div", { className: "th-preference-list", children: ["email", "sms", "whatsapp"].map((n) => /* @__PURE__ */ a("label", { children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: n === "email" ? "Email" : n === "sms" ? "SMS" : "WhatsApp" }),
        /* @__PURE__ */ e("small", { children: "Receber comunicações por este canal." })
      ] }),
      /* @__PURE__ */ e("input", { type: "checkbox", checked: i[n], onChange: (p) => s({ ...i, [n]: p.target.checked }) })
    ] }, n)) }),
    /* @__PURE__ */ e(d, { onClick: t, children: "Salvar preferências" })
  ] }) });
}
function _e() {
  const [r, t] = $("th-demo-records", [{ id: "1", name: "Nova identidade visual", owner: "Marina Costa", status: "Em andamento", updated: "Hoje" }, { id: "2", name: "Portal de conteúdo", owner: "Gabriel Dias", status: "Concluído", updated: "Ontem" }, { id: "3", name: "Comunidade de clientes", owner: "Clara Menezes", status: "Em andamento", updated: "10 dez" }, { id: "4", name: "Campanha de dezembro", owner: "Marina Costa", status: "Pendente", updated: "09 dez" }]), [i, s] = h([]), [n, p] = h("Todos"), [l, u] = h(!1);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Projetos", description: "Uma visão organizada do que está em movimento.", actions: /* @__PURE__ */ a(d, { onClick: () => u(!0), children: [
      /* @__PURE__ */ e(v, { name: "plus", size: 16 }),
      "Novo projeto"
    ] }) }),
    /* @__PURE__ */ a(ne, { children: [
      /* @__PURE__ */ e(I, { label: "Status", value: n, onChange: (c) => p(c.target.value), options: ["Todos", "Em andamento", "Concluído", "Pendente"].map((c) => ({ label: c, value: c })) }),
      i.length > 0 && /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => t(r.map((c) => i.includes(c.id) ? { ...c, status: "Concluído" } : c)), children: [
        "Concluir ",
        i.length,
        " selecionados"
      ] })
    ] }),
    /* @__PURE__ */ e(ae, { title: "Projetos", data: r.filter((c) => n === "Todos" || c.status === n), onSelectionChange: s, columns: [{ key: "name", label: "Projeto" }, { key: "owner", label: "Responsável" }, { key: "status", label: "Status", render: (c) => /* @__PURE__ */ e(X, { status: c.status }) }, { key: "updated", label: "Atualização" }] }),
    /* @__PURE__ */ e(j, { open: l, onOpenChange: u, title: "Novo projeto demonstrativo", children: /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (c) => {
      c.preventDefault();
      const b = new FormData(c.currentTarget);
      t([...r, { id: H(), name: String(b.get("name")), owner: "Marina Costa", status: "Pendente", updated: "Agora" }]), u(!1);
    }, children: [
      /* @__PURE__ */ e(P, { name: "name", label: "Nome do projeto", required: !0 }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Criar projeto local" })
    ] }) })
  ] });
}
function be() {
  const [r, t] = h("30"), [i, s] = $("th-demo-start-checklist", [!0, !0, !1, !1]), n = Ce.slice(0, 3), p = r === "7" ? 0.35 : r === "90" ? 2.6 : 1;
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { eyebrow: "SEU ESPAÇO DE TRABALHO", title: "Bom dia, Marina.", description: "Um novo dia para aproximar pessoas e colocar boas ideias em movimento.", actions: /* @__PURE__ */ e(I, { "aria-label": "Período dos indicadores", value: r, onChange: (l) => t(l.target.value), options: [{ value: "7", label: "Últimos 7 dias" }, { value: "30", label: "Últimos 30 dias" }, { value: "90", label: "Últimos 90 dias" }] }) }),
    /* @__PURE__ */ e(V, { children: "Indicadores fictícios para explorar os componentes e suas interações." }),
    /* @__PURE__ */ a("div", { className: "th-dashboard-welcome", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(w, { tone: "brand", children: "SEU PRÓXIMO PASSO" }),
        /* @__PURE__ */ a("h2", { children: [
          "Uma boa ideia merece",
          /* @__PURE__ */ e("br", {}),
          "uma boa conversa."
        ] }),
        /* @__PURE__ */ e("p", { children: "Sua próxima campanha pode começar com um gesto simples." }),
        /* @__PURE__ */ e(d, { onClick: () => U("T10"), children: "Criar uma campanha" })
      ] }),
      /* @__PURE__ */ e(K, { name: "mail", size: 210 })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-metric-grid", children: [
      /* @__PURE__ */ e(_, { label: "Contatos ativos", value: Math.round(2480 * p).toLocaleString("pt-BR"), change: "12,8%", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Mensagens entregues", value: Math.round(18640 * p).toLocaleString("pt-BR"), change: "8,2%", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Taxa de abertura", value: r === "7" ? "42,1%" : "38,4%", change: "4,2 pontos", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Conversas iniciadas", value: Math.round(124 * p), change: "16,3%", trend: "up" })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-dashboard-grid", children: [
      /* @__PURE__ */ e(B, { className: "th-dashboard-chart", children: /* @__PURE__ */ e(J, { title: "Cada interação conta", description: "Evolução de engajamento no período demonstrativo.", children: /* @__PURE__ */ e(Se, { type: "area", title: "Interações ao longo do período", height: 220, data: [{ label: "01 dez", value: 240 }, { label: "03 dez", value: 430 }, { label: "05 dez", value: 390 }, { label: "07 dez", value: 620 }, { label: "09 dez", value: 540 }, { label: "11 dez", value: 780 }].map((l) => ({ ...l, value: Math.round(l.value * p) })) }) }) }),
      /* @__PURE__ */ a(B, { className: "th-dashboard-checklist", children: [
        /* @__PURE__ */ e("span", { className: "th-eyebrow", children: "UMA BASE BEM PREPARADA" }),
        /* @__PURE__ */ e("h3", { children: "Seu espaço, do seu jeito." }),
        /* @__PURE__ */ e(Y, { value: i.filter(Boolean).length * 25, label: "Configuração inicial" }),
        /* @__PURE__ */ e("div", { children: ["Organizar os primeiros contatos", "Personalizar o espaço", "Preparar uma campanha", "Convidar a equipe"].map((l, u) => /* @__PURE__ */ a("label", { children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: i[u], onChange: (c) => s(i.map((b, o) => o === u ? c.target.checked : b)) }),
          /* @__PURE__ */ e("span", { children: l })
        ] }, l)) }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => U("T08"), children: "Continuar configuração" })
      ] })
    ] }),
    /* @__PURE__ */ e(J, { title: "Campanhas recentes", action: /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => U("T11"), children: "Ver todas" }), children: /* @__PURE__ */ e(ae, { title: "Campanhas recentes", searchable: !1, data: n, pageSize: 3, onRowClick: () => U("T11"), columns: [{ key: "name", label: "Campanha", render: (l) => /* @__PURE__ */ a("div", { className: "th-record-name", children: [
      /* @__PURE__ */ e("span", { className: "th-record-icon", children: /* @__PURE__ */ e(v, { name: "mail", size: 17 }) }),
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: l.name }),
        /* @__PURE__ */ e("small", { children: l.channel })
      ] })
    ] }) }, { key: "status", label: "Status", render: (l) => /* @__PURE__ */ e(X, { status: l.status }) }, { key: "audience", label: "Contatos" }, { key: "opens", label: "Abertura" }] }) })
  ] });
}
function He({ onSuccess: r = () => U("T09") }) {
  const [t, i] = h("login"), [s, n] = h(!1), [p, l] = h(""), [u, c] = h("marina@exemplo.test"), b = (x) => {
    x.preventDefault();
    const y = new FormData(x.currentTarget);
    if (l(""), t === "verify" && y.get("code") !== "123456") {
      l("Nesta demonstração, use o código 123456.");
      return;
    }
    if (t === "recover") {
      i("verify");
      return;
    }
    if (t === "signup") {
      i("verify");
      return;
    }
    n(!0);
  };
  return /* @__PURE__ */ a("div", { className: "th-auth-layout", children: [
    /* @__PURE__ */ a("aside", { children: [
      /* @__PURE__ */ e(fe, {}),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "UM ESPAÇO PARA CONECTAR" }),
        /* @__PURE__ */ a("h2", { children: [
          "Mais contexto.",
          /* @__PURE__ */ e("br", {}),
          "Mais proximidade.",
          /* @__PURE__ */ e("br", {}),
          /* @__PURE__ */ e("em", { children: "Mais possibilidades." })
        ] }),
        /* @__PURE__ */ e(Re, { variant: "contacts" })
      ] }),
      /* @__PURE__ */ e("span", { children: "Thamiel UI Lite • Experiência demonstrativa" })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-auth-main", children: [
      /* @__PURE__ */ a("div", { className: "th-auth-top", children: [
        /* @__PURE__ */ e(w, { tone: "brand", children: "Demonstração" }),
        /* @__PURE__ */ e("button", { onClick: () => U("T01"), children: "Voltar ao site " })
      ] }),
      /* @__PURE__ */ e("div", { className: "th-auth-form", children: s ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ e("span", { className: "th-success-disc", children: /* @__PURE__ */ e(v, { name: "check", size: 28 }) }),
        /* @__PURE__ */ e("h1", { children: "Pronto para continuar." }),
        /* @__PURE__ */ e("p", { children: "Acesso demonstrado com sucesso. Nenhuma conta real foi criada ou autenticada." }),
        /* @__PURE__ */ e(d, { size: "lg", onClick: r, children: "Explorar meu espaço" })
      ] }) : /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ e("p", { className: "th-eyebrow", children: t === "login" ? "SEU ESPAÇO ESTÁ AQUI" : t === "signup" ? "VAMOS COMEÇAR" : "ACESSO DEMONSTRATIVO" }),
        /* @__PURE__ */ e("h1", { children: { login: "Bom ter você por aqui.", signup: "Toda boa história tem um começo.", recover: "Vamos recuperar seu acesso.", verify: "Só mais um passo." }[t] }),
        /* @__PURE__ */ e("p", { children: t === "verify" ? `Código demonstrativo para ${u}. Use 123456.` : t === "recover" ? "Informe um email fictício para conhecer o fluxo de recuperação." : "Use dados fictícios para explorar o fluxo. Nenhuma credencial será transmitida." }),
        /* @__PURE__ */ a("form", { onSubmit: b, className: "th-form-stack", children: [
          t === "signup" && /* @__PURE__ */ e(P, { label: "Seu nome", name: "name", required: !0, placeholder: "Marina Costa", autoComplete: "off" }),
          t !== "verify" && /* @__PURE__ */ e(P, { label: "Email", name: "email", type: "email", required: !0, value: u, onChange: (x) => c(x.target.value), autoComplete: "off" }),
          (t === "login" || t === "signup") && /* @__PURE__ */ e(P, { label: "Senha demonstrativa", name: "password", type: "password", required: !0, minLength: 8, placeholder: "Crie um exemplo com 8 caracteres", autoComplete: "new-password", hint: "Não use uma senha real neste exemplo." }),
          t === "verify" && /* @__PURE__ */ e(P, { label: "Código de verificação", name: "code", inputMode: "numeric", pattern: "[0-9]{6}", maxLength: 6, required: !0, placeholder: "123456" }),
          t === "login" && /* @__PURE__ */ e("button", { type: "button", className: "th-auth-forgot", onClick: () => {
            i("recover"), l("");
          }, children: "Esqueci minha senha" }),
          p && /* @__PURE__ */ e(Q, { tone: "danger", children: p }),
          /* @__PURE__ */ e(d, { type: "submit", size: "lg", children: t === "login" ? "Entrar na demonstração" : t === "signup" ? "Criar conta demonstrativa" : t === "recover" ? "Continuar recuperação" : "Verificar código" })
        ] }),
        /* @__PURE__ */ e("div", { className: "th-auth-bottom", children: t === "login" ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("span", { children: "Primeira vez por aqui?" }),
          /* @__PURE__ */ e("button", { onClick: () => {
            i("signup"), l("");
          }, children: "Conheça o cadastro" })
        ] }) : /* @__PURE__ */ e("button", { onClick: () => {
          i("login"), l("");
        }, children: "Voltar para entrar" }) })
      ] }) }),
      /* @__PURE__ */ e("small", { className: "th-auth-footer", children: "Autenticação real e segurança de acesso são implementadas pelo produto consumidor." })
    ] })
  ] });
}
function Ge({ onComplete: r = () => U("T09") }) {
  const [t, i] = $("th-demo-onboarding", { step: 0, company: "Estúdio Aurora", role: "Produto", goal: "Relacionamento", invite: "", completed: !1 }), [s, n] = h(""), p = (l) => {
    if (l.preventDefault(), t.step === 0 && t.company.trim().length < 2) {
      n("Dê um nome ao seu espaço de trabalho.");
      return;
    }
    n(""), t.step === 2 ? i({ ...t, completed: !0 }) : i({ ...t, step: t.step + 1 });
  };
  return /* @__PURE__ */ a("div", { className: "th-onboarding", children: [
    /* @__PURE__ */ a("div", { className: "th-onboarding-brand", children: [
      /* @__PURE__ */ e(fe, {}),
      /* @__PURE__ */ e(w, { tone: "brand", children: "Vamos começar" })
    ] }),
    t.completed ? /* @__PURE__ */ a("div", { className: "th-completion", children: [
      /* @__PURE__ */ e(K, { name: "start", size: 200 }),
      /* @__PURE__ */ e("h1", { children: "Seu espaço já tem um começo." }),
      /* @__PURE__ */ a("p", { children: [
        t.company,
        " está pronto para explorar. As informações foram salvas somente neste navegador."
      ] }),
      /* @__PURE__ */ e(d, { size: "lg", onClick: r, children: "Conhecer meu espaço" }),
      /* @__PURE__ */ e(d, { variant: "ghost", onClick: () => i({ ...t, completed: !1, step: 0 }), children: "Rever configuração" })
    ] }) : /* @__PURE__ */ a("div", { className: "th-onboarding-layout", children: [
      /* @__PURE__ */ a("aside", { children: [
        /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "CADA NEGÓCIO TEM SEU JEITO" }),
        /* @__PURE__ */ a("h1", { children: [
          "Vamos preparar",
          /* @__PURE__ */ e("br", {}),
          "o seu espaço."
        ] }),
        /* @__PURE__ */ e("p", { children: "Algumas escolhas simples para deixar tudo mais próximo da sua rotina." }),
        /* @__PURE__ */ e(K, { name: t.step === 0 ? "team" : t.step === 1 ? "start" : "contacts", size: 210 }),
        /* @__PURE__ */ e("small", { children: "O progresso é salvo neste navegador." })
      ] }),
      /* @__PURE__ */ a("form", { onSubmit: p, children: [
        /* @__PURE__ */ a("div", { className: "th-onboarding-progress", children: [
          /* @__PURE__ */ a("span", { children: [
            "Etapa ",
            t.step + 1,
            " de 3"
          ] }),
          /* @__PURE__ */ e(Y, { value: (t.step + 1) / 3 * 100, showValue: !1 })
        ] }),
        t.step === 0 ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Qual é o nome da sua ideia?" }),
          /* @__PURE__ */ e("p", { children: "Seu espaço de trabalho reúne a equipe, os contatos e as próximas ações." }),
          /* @__PURE__ */ e(P, { label: "Nome da organização", value: t.company, onChange: (l) => i({ ...t, company: l.target.value }), required: !0 }),
          /* @__PURE__ */ e(I, { label: "Sua área de atuação", value: t.role, onChange: (l) => i({ ...t, role: l.target.value }), options: ["Produto", "Marketing", "Vendas", "Atendimento", "Gestão"].map((l) => ({ label: l, value: l })) })
        ] }) : t.step === 1 ? /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "O que você quer fazer primeiro?" }),
          /* @__PURE__ */ e("p", { children: "Essa escolha fica registrada na configuração demonstrativa." }),
          /* @__PURE__ */ e("div", { className: "th-onboarding-options", children: [{ label: "Relacionamento", text: "Conhecer e organizar os contatos.", icon: "contact" }, { label: "Comunicação", text: "Criar a próxima campanha.", icon: "mail" }, { label: "Atendimento", text: "Cuidar de cada conversa.", icon: "message" }].map((l) => /* @__PURE__ */ a("label", { children: [
            /* @__PURE__ */ e("input", { type: "radio", name: "goal", value: l.label, checked: t.goal === l.label, onChange: () => i({ ...t, goal: l.label }) }),
            /* @__PURE__ */ e(v, { name: l.icon, size: 23 }),
            /* @__PURE__ */ a("span", { children: [
              /* @__PURE__ */ e("strong", { children: l.label }),
              /* @__PURE__ */ e("small", { children: l.text })
            ] })
          ] }, l.label)) })
        ] }) : /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Boas ideias crescem juntas." }),
          /* @__PURE__ */ e("p", { children: "Se quiser, inclua um email fictício para demonstrar o convite à equipe." }),
          /* @__PURE__ */ e(P, { label: "Email da pessoa (opcional)", type: "email", value: t.invite, onChange: (l) => i({ ...t, invite: l.target.value }), placeholder: "equipe@exemplo.test" }),
          /* @__PURE__ */ e(Q, { tone: "info", children: "Nenhum convite será enviado. Você poderá gerenciar os exemplos na tela de equipe." }),
          /* @__PURE__ */ e(pe, { items: [{ label: "Organização", value: t.company }, { label: "Primeiro objetivo", value: t.goal }] })
        ] }),
        s && /* @__PURE__ */ e(Q, { tone: "danger", children: s }),
        /* @__PURE__ */ a("div", { className: "th-editor-form-actions", children: [
          /* @__PURE__ */ e(d, { variant: "ghost", disabled: t.step === 0, onClick: () => i({ ...t, step: t.step - 1 }), children: "Voltar" }),
          /* @__PURE__ */ e(d, { type: "submit", children: t.step === 2 ? "Preparar meu espaço" : "Continuar" })
        ] })
      ] })
    ] })
  ] });
}
function We({ onSave: r }) {
  const [t, i] = $("th-demo-settings", { name: "Estúdio Aurora", website: "https://aurora.exemplo.test", language: "Português", timezone: "São Paulo", displayName: "Marina Costa", email: "marina@exemplo.test", summaries: !0, campaigns: !0, team: !1 }), [s, n] = h(t);
  oe(() => n(t), [t]);
  const [p, l] = h("organization"), [u, c] = h(!1), b = (o) => {
    o.preventDefault(), i(s), c(!0), r?.(s);
  };
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Configurações", description: "Um espaço que acompanha o jeito da sua equipe trabalhar." }),
    /* @__PURE__ */ a("div", { className: "th-settings-layout", children: [
      /* @__PURE__ */ a("nav", { "aria-label": "Categorias de configuração", children: [
        [{ id: "organization", title: "Organização", icon: "building" }, { id: "profile", title: "Meu perfil", icon: "user" }, { id: "preferences", title: "Preferências", icon: "settings" }, { id: "notifications", title: "Notificações", icon: "bell" }].map((o) => /* @__PURE__ */ a("button", { className: p === o.id ? "th-active" : "", onClick: () => {
          l(o.id), c(!1);
        }, children: [
          /* @__PURE__ */ e(v, { name: o.icon, size: 18 }),
          o.title
        ] }, o.id)),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(v, { name: "shield", size: 20 }),
          /* @__PURE__ */ e("p", { children: "Preferências locais. Nenhuma configuração externa é alterada." })
        ] })
      ] }),
      /* @__PURE__ */ a("form", { className: "th-settings-form", onSubmit: b, children: [
        p === "organization" && /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Seu espaço de trabalho" }),
          /* @__PURE__ */ e("p", { children: "As informações que identificam sua organização na plataforma." }),
          /* @__PURE__ */ a("div", { className: "th-settings-avatar", children: [
            /* @__PURE__ */ e(Z, { name: s.name, size: 64 }),
            /* @__PURE__ */ a("span", { children: [
              "As iniciais acompanham",
              /* @__PURE__ */ e("br", {}),
              "o nome da organização."
            ] })
          ] }),
          /* @__PURE__ */ e(P, { label: "Nome da organização", value: s.name, onChange: (o) => {
            n({ ...s, name: o.target.value }), c(!1);
          }, required: !0 }),
          /* @__PURE__ */ e(P, { label: "Site", type: "url", value: s.website, onChange: (o) => {
            n({ ...s, website: o.target.value }), c(!1);
          } }),
          /* @__PURE__ */ e(V, { children: "Os endereços do exemplo são fictícios." })
        ] }),
        p === "profile" && /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Como a equipe vê você" }),
          /* @__PURE__ */ e("p", { children: "Essas informações aparecem nas ações e conversas demonstrativas." }),
          /* @__PURE__ */ e(Z, { name: s.displayName, size: 64 }),
          /* @__PURE__ */ e(P, { label: "Nome de exibição", value: s.displayName, onChange: (o) => {
            n({ ...s, displayName: o.target.value }), c(!1);
          }, required: !0 }),
          /* @__PURE__ */ e(P, { label: "Email demonstrativo", type: "email", value: s.email, onChange: (o) => {
            n({ ...s, email: o.target.value }), c(!1);
          }, required: !0 })
        ] }),
        p === "preferences" && /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "Pequenas escolhas, mais conforto" }),
          /* @__PURE__ */ e("p", { children: "Preferências visuais e de formato para demonstrar a configuração." }),
          /* @__PURE__ */ e(I, { label: "Idioma de preferência", value: s.language, onChange: (o) => {
            n({ ...s, language: o.target.value }), c(!1);
          }, options: ["Português", "Inglês", "Espanhol"].map((o) => ({ label: o, value: o })) }),
          /* @__PURE__ */ e(I, { label: "Fuso horário de preferência", value: s.timezone, onChange: (o) => {
            n({ ...s, timezone: o.target.value }), c(!1);
          }, options: ["São Paulo", "Nova York", "Lisboa"].map((o) => ({ label: o, value: o })) }),
          /* @__PURE__ */ e(Q, { tone: "info", children: "As preferências são salvas localmente. Tradução e conversão de horários são responsabilidades da aplicação consumidora." })
        ] }),
        p === "notifications" && /* @__PURE__ */ a(E, { children: [
          /* @__PURE__ */ e("h2", { children: "O que você quer acompanhar?" }),
          /* @__PURE__ */ e("p", { children: "Escolha os assuntos que merecem sua atenção." }),
          /* @__PURE__ */ e("div", { className: "th-preference-list", children: [{ key: "summaries", title: "Resumo da operação", text: "Uma visão dos principais acontecimentos." }, { key: "campaigns", title: "Atualizações de campanhas", text: "Mudanças de status e resultados." }, { key: "team", title: "Atividades da equipe", text: "Convites e alterações no espaço." }].map((o) => /* @__PURE__ */ a("label", { children: [
            /* @__PURE__ */ a("span", { children: [
              /* @__PURE__ */ e("strong", { children: o.title }),
              /* @__PURE__ */ e("small", { children: o.text })
            ] }),
            /* @__PURE__ */ e("input", { type: "checkbox", checked: s[o.key], onChange: (x) => {
              n({ ...s, [o.key]: x.target.checked }), c(!1);
            } })
          ] }, o.key)) })
        ] }),
        /* @__PURE__ */ a("div", { className: "th-editor-form-actions", children: [
          /* @__PURE__ */ e(d, { variant: "secondary", onClick: () => {
            n(t), c(!1);
          }, children: "Descartar alterações" }),
          /* @__PURE__ */ e(d, { type: "submit", children: "Salvar preferências" })
        ] }),
        u && /* @__PURE__ */ e(W, { children: "Preferências salvas neste navegador." })
      ] })
    ] })
  ] });
}
const Je = [{ id: "tm1", name: "Marina Costa", email: "marina@exemplo.test", role: "Administradora", status: "Ativo" }, { id: "tm2", name: "Gabriel Dias", email: "gabriel@exemplo.test", role: "Editor", status: "Ativo" }, { id: "tm3", name: "Clara Menezes", email: "clara@exemplo.test", role: "Leitora", status: "Pendente" }];
function Qe({ members: r, onChange: t }) {
  const [i, s] = re(r, t, "th-demo-team", Je), [n, p] = h("team"), [l, u] = h(!1), [c, b] = h(""), [o, x] = $("th-demo-permissions", [[!0, !0, !0], [!0, !0, !1], [!0, !0, !1], [!0, !1, !1], [!0, !1, !1]]);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Sua equipe", description: "Contexto compartilhado para construir melhor, juntos.", actions: /* @__PURE__ */ a(d, { onClick: () => u(!0), children: [
      /* @__PURE__ */ e(v, { name: "user-plus", size: 16 }),
      "Convidar pessoa"
    ] }) }),
    /* @__PURE__ */ e(V, { children: "Convites, papéis e permissões são demonstrativos. Nenhum acesso real é concedido." }),
    /* @__PURE__ */ a("div", { className: "th-seat-usage", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("strong", { children: [
          i.length,
          " de 5 espaços ocupados"
        ] }),
        /* @__PURE__ */ e("span", { children: "Plano Crescer demonstrativo" })
      ] }),
      /* @__PURE__ */ e(Y, { value: i.length / 5 * 100, showValue: !1 })
    ] }),
    /* @__PURE__ */ e(se, { value: n, onValueChange: p, items: [{ value: "team", label: "Pessoas", count: i.length }, { value: "roles", label: "Papéis e permissões" }] }),
    n === "team" ? /* @__PURE__ */ e(ae, { title: "Pessoas da equipe", data: i, pageSize: 8, columns: [{ key: "name", label: "Pessoa", render: (y) => /* @__PURE__ */ a("div", { className: "th-record-name", children: [
      /* @__PURE__ */ e(Z, { name: y.name, size: "sm" }),
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: y.name }),
        /* @__PURE__ */ e("small", { children: y.email })
      ] })
    ] }) }, { key: "role", label: "Papel", render: (y) => /* @__PURE__ */ e(I, { "aria-label": `Papel de ${y.name}`, value: y.role, onChange: (A) => {
      s(i.map((N) => N.id === y.id ? { ...N, role: A.target.value } : N)), b("Papel alterado na demonstração.");
    }, options: ["Administradora", "Editor", "Leitora"].map((A) => ({ label: A, value: A })) }) }, { key: "status", label: "Status", render: (y) => /* @__PURE__ */ e(X, { status: y.status }) }, { key: "action", label: "Ações", sortable: !1, render: (y) => y.id === "tm1" ? /* @__PURE__ */ e(w, { children: "Você" }) : /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => {
      s(i.filter((A) => A.id !== y.id)), b("Pessoa removida somente da demonstração.");
    }, "aria-label": `Remover ${y.name}`, children: /* @__PURE__ */ e(v, { name: "trash", size: 15 }) }) }] }) : /* @__PURE__ */ a("div", { className: "th-permission-matrix", children: [
      /* @__PURE__ */ a("table", { children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Recurso" }),
          ["Administradora", "Editor", "Leitora"].map((y) => /* @__PURE__ */ e("th", { children: y }, y))
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: ["Visualizar contatos", "Editar campanhas", "Gerenciar arquivos", "Convidar equipe", "Administrar faturamento"].map((y, A) => /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { children: y }),
          o[A].map((N, k) => /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("input", { type: "checkbox", checked: N, "aria-label": `${y}: ${["Administradora", "Editor", "Leitora"][k]}`, onChange: (O) => x(o.map((M, R) => R === A ? M.map((S, D) => D === k ? O.target.checked : S) : M)) }) }, k))
        ] }, y)) })
      ] }),
      /* @__PURE__ */ e("p", { children: "Esta matriz representa a interface. A autorização real precisa ser validada no servidor." })
    ] }),
    /* @__PURE__ */ e(W, { children: c }),
    /* @__PURE__ */ e(j, { open: l, onOpenChange: u, title: "Mais uma pessoa para construir junto", description: "O convite será adicionado à lista local. Nenhum email será enviado.", children: /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (y) => {
      y.preventDefault();
      const A = new FormData(y.currentTarget), N = String(A.get("email"));
      if (i.some((k) => k.email.toLowerCase() === N.toLowerCase())) {
        b("Essa pessoa já está na lista demonstrativa."), u(!1);
        return;
      }
      s([...i, { id: H(), name: String(A.get("name")), email: N, role: String(A.get("role")), status: "Pendente" }]), u(!1), b("Convite demonstrativo adicionado à lista.");
    }, children: [
      /* @__PURE__ */ e(P, { label: "Nome", name: "name", required: !0 }),
      /* @__PURE__ */ e(P, { label: "Email fictício", name: "email", type: "email", required: !0, placeholder: "equipe@exemplo.test" }),
      /* @__PURE__ */ e(I, { label: "Papel", name: "role", options: ["Editor", "Leitora", "Administradora"].map((y) => ({ value: y, label: y })) }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Adicionar convite demo" })
    ] }) })
  ] });
}
function Ze() {
  const [r, t] = $("th-demo-plan", "crescer"), [i, s] = h(!1), [n, p] = h(""), l = ge.find((c) => c.id === r) ?? ge[1], u = [{ id: "INV-003", period: "Dezembro de 2026", amount: l.price, status: "Paga", date: "01 dez 2026" }, { id: "INV-002", period: "Novembro de 2026", amount: 129, status: "Paga", date: "01 nov 2026" }, { id: "INV-001", period: "Outubro de 2026", amount: 129, status: "Paga", date: "01 out 2026" }];
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Plano e consumo", description: "Uma visão clara do seu espaço e do que está em uso." }),
    /* @__PURE__ */ e(V, { children: "Planos, preços e faturas fictícios. Nenhuma cobrança ou alteração de assinatura real é realizada." }),
    /* @__PURE__ */ a("div", { className: "th-billing-top", children: [
      /* @__PURE__ */ a(B, { className: "th-current-plan", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(w, { tone: "brand", children: "PLANO ATUAL" }),
          /* @__PURE__ */ e("h2", { children: l.name }),
          /* @__PURE__ */ e("p", { children: l.description }),
          /* @__PURE__ */ a("div", { className: "th-plan-price", children: [
            /* @__PURE__ */ e("strong", { children: he(l.price) }),
            /* @__PURE__ */ e("span", { children: "/ mês, no exemplo" })
          ] }),
          /* @__PURE__ */ e(d, { variant: "secondary", onClick: () => s(!0), children: "Conhecer outros planos" })
        ] }),
        /* @__PURE__ */ e(K, { name: "usage", size: 165 })
      ] }),
      /* @__PURE__ */ a(B, { className: "th-usage-card", children: [
        /* @__PURE__ */ e("h3", { children: "Seu espaço em números" }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(Y, { value: 24.8, label: "Contatos" }),
          /* @__PURE__ */ e("span", { children: "2.480 de 10.000" })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(Y, { value: 37.3, label: "Mensagens" }),
          /* @__PURE__ */ e("span", { children: "18.640 de 50.000" })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(Y, { value: 60, label: "Equipe" }),
          /* @__PURE__ */ e("span", { children: "3 de 5 pessoas" })
        ] }),
        /* @__PURE__ */ e("small", { children: "Valores demonstrativos. Limites não representam uma oferta comercial." })
      ] })
    ] }),
    /* @__PURE__ */ e(J, { title: "Histórico de faturas", description: "Exemplos para demonstrar a listagem e o download.", children: /* @__PURE__ */ e(ae, { title: "Faturas", data: u, searchable: !1, pageSize: 5, columns: [{ key: "id", label: "Documento" }, { key: "period", label: "Referência" }, { key: "date", label: "Data" }, { key: "amount", label: "Valor", render: (c) => he(c.amount) }, { key: "status", label: "Status", render: (c) => /* @__PURE__ */ e(w, { tone: "success", children: c.status }) }, { key: "download", label: "Arquivo", sortable: !1, render: (c) => /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => ee(`${c.id}-demo.txt`, `FATURA DEMONSTRATIVA
Sem validade fiscal ou cobrança

Referência: ${c.period}
Valor fictício: ${he(c.amount)}
Status: ${c.status}
`), children: [
      /* @__PURE__ */ e(v, { name: "download", size: 15 }),
      "Baixar exemplo"
    ] }) }] }) }),
    /* @__PURE__ */ e(W, { children: n }),
    /* @__PURE__ */ e(j, { open: i, onOpenChange: s, title: "Um plano para cada momento", description: "Esta seleção altera apenas o exemplo no navegador.", children: /* @__PURE__ */ e("div", { className: "th-plan-options", children: ge.map((c) => /* @__PURE__ */ a("button", { className: r === c.id ? "th-selected" : "", onClick: () => {
      t(c.id), s(!1), p(`Plano ${c.name} selecionado na demonstração.`);
    }, children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: c.name }),
        /* @__PURE__ */ e("small", { children: c.description })
      ] }),
      /* @__PURE__ */ a("b", { children: [
        he(c.price),
        /* @__PURE__ */ e("small", { children: "/ mês fictício" })
      ] }),
      r === c.id && /* @__PURE__ */ e(v, { name: "checkCircle", size: 18 })
    ] }, c.id)) }) })
  ] });
}
function Ke() {
  const [r, t] = $("th-demo-credentials", [{ id: "key1", name: "Integração principal", prefix: "demo_aurora_01", token: "demo_aurora_01_ficticio_sem_acesso", created: "03 dez 2026", status: "Ativo" }]), [i, s] = h(!1), [n, p] = h([]), [l, u] = h(""), [c, b] = h(null);
  return /* @__PURE__ */ a(J, { title: "Chaves de API", description: "Uma identificação para cada integração. Os valores abaixo são fictícios.", action: /* @__PURE__ */ a(d, { size: "sm", onClick: () => s(!0), children: [
    /* @__PURE__ */ e(v, { name: "plus", size: 15 }),
    "Criar chave demo"
  ] }), children: [
    /* @__PURE__ */ e(V, { children: "Tokens demonstrativos, sem acesso a sistemas ou dados reais." }),
    /* @__PURE__ */ e("div", { className: "th-key-list", children: r.map((o) => /* @__PURE__ */ a(B, { className: "th-key-card", children: [
      /* @__PURE__ */ e("span", { className: "th-key-icon", children: /* @__PURE__ */ e(v, { name: "lock", size: 21 }) }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("strong", { children: o.name }),
        /* @__PURE__ */ e("code", { children: n.includes(o.id) ? o.token : `${o.prefix}_••••••••••••` }),
        /* @__PURE__ */ a("small", { children: [
          "Criada em ",
          o.created
        ] })
      ] }),
      /* @__PURE__ */ e(X, { status: o.status }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": n.includes(o.id) ? `Ocultar ${o.name}` : `Mostrar ${o.name}`, onClick: () => p(n.includes(o.id) ? n.filter((x) => x !== o.id) : [...n, o.id]), children: /* @__PURE__ */ e(v, { name: n.includes(o.id) ? "eyeOff" : "eye", size: 16 }) }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": `Copiar ${o.name}`, onClick: async () => {
          try {
            await navigator.clipboard.writeText(o.token), u("Chave fictícia copiada.");
          } catch {
            u("Não foi possível copiar automaticamente. Revele e selecione o valor.");
          }
        }, children: /* @__PURE__ */ e(v, { name: "copy", size: 16 }) }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", disabled: o.status === "Revogada", onClick: () => b(o), children: "Revogar" })
      ] })
    ] }, o.id)) }),
    /* @__PURE__ */ e(W, { children: l }),
    /* @__PURE__ */ e(j, { open: i, onOpenChange: s, title: "Nomeie a integração", description: "Será gerado um identificador fictício, sem acesso real.", children: /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (o) => {
      o.preventDefault();
      const x = new FormData(o.currentTarget), y = H();
      t([...r, { id: y, name: String(x.get("name")), prefix: `demo_${y.slice(0, 8)}`, token: `demo_${y}_ficticio`, created: "Agora", status: "Ativo" }]), s(!1), u("Chave demonstrativa criada.");
    }, children: [
      /* @__PURE__ */ e(P, { name: "name", label: "Nome da chave", required: !0, placeholder: "Integração da loja" }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Criar chave demonstrativa" })
    ] }) }),
    /* @__PURE__ */ e(j, { open: !!c, onOpenChange: (o) => !o && b(null), title: "Revogar chave demonstrativa?", description: "Apenas o status local será alterado.", footer: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ e(d, { variant: "secondary", onClick: () => b(null), children: "Cancelar" }),
      /* @__PURE__ */ e(d, { variant: "danger", onClick: () => {
        t(r.map((o) => o.id === c?.id ? { ...o, status: "Revogada" } : o)), b(null), u("Chave revogada na demonstração.");
      }, children: "Revogar exemplo" })
    ] }), children: /* @__PURE__ */ e("p", { children: c?.name }) })
  ] });
}
function Xe() {
  const [r, t] = $("th-demo-integrations", ["planilhas"]), [i, s] = h(""), [n, p] = h(null), [l, u] = h(!1), [c, b] = h("");
  return /* @__PURE__ */ a(J, { title: "Seu ecossistema", description: "Explore como as integrações podem se organizar no produto.", children: [
    /* @__PURE__ */ e(V, { children: "Conexões simuladas. Nenhum serviço externo será acessado." }),
    /* @__PURE__ */ e(P, { label: "Buscar integração", value: i, onChange: (o) => s(o.target.value), placeholder: "Planilhas, loja, agenda..." }),
    /* @__PURE__ */ e("div", { className: "th-platform-integrations", children: De.filter((o) => `${o.name} ${o.category}`.toLowerCase().includes(i.toLowerCase())).map((o) => /* @__PURE__ */ a(B, { className: "th-platform-integration-card", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("span", { className: "th-integration-logo", children: /* @__PURE__ */ e(v, { name: o.icon, size: 27 }) }),
        r.includes(o.id) && /* @__PURE__ */ e(w, { tone: "success", children: "Conectado no demo" })
      ] }),
      /* @__PURE__ */ e("h3", { children: o.name }),
      /* @__PURE__ */ e("p", { children: o.description }),
      /* @__PURE__ */ e(d, { variant: "secondary", size: "sm", onClick: () => {
        p(o), u(!1);
      }, children: r.includes(o.id) ? "Configurar" : "Conhecer integração" })
    ] }, o.id)) }),
    /* @__PURE__ */ e(W, { children: c }),
    /* @__PURE__ */ e(j, { open: !!n, onOpenChange: (o) => !o && p(null), title: n?.name ?? "Integração", description: "Configuração demonstrativa. Use apenas dados fictícios.", children: /* @__PURE__ */ a("div", { className: "th-form-stack", children: [
      /* @__PURE__ */ e(P, { label: "Nome da conexão", defaultValue: `Conexão ${n?.name ?? ""}` }),
      /* @__PURE__ */ e(P, { label: "Endereço de exemplo", defaultValue: "https://api.exemplo.test/v1" }),
      /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => u(!0), children: [
        /* @__PURE__ */ e(v, { name: "activity", size: 16 }),
        "Simular teste de conexão"
      ] }),
      l && /* @__PURE__ */ e(Q, { tone: "success", title: "Teste demonstrativo concluído", children: "Uma resposta simulada foi recebida. Nenhuma requisição externa foi realizada." }),
      /* @__PURE__ */ e("div", { className: "th-inline-actions", children: n && r.includes(n.id) ? /* @__PURE__ */ e(d, { variant: "danger", onClick: () => {
        t(r.filter((o) => o !== n.id)), b(`${n.name} desconectado no exemplo.`), p(null);
      }, children: "Desconectar demo" }) : /* @__PURE__ */ e(d, { disabled: !l, onClick: () => {
        n && (t([...r, n.id]), b(`${n.name} conectado na demonstração.`), p(null));
      }, children: "Conectar na demonstração" }) })
    ] }) })
  ] });
}
function Ye() {
  const [r, t] = $("th-demo-webhooks", [{ id: "wh1", name: "Atualizações de contatos", url: "https://api.exemplo.test/eventos", event: "contact.updated", active: !0 }]), [i, s] = h(!1), [n, p] = h(!1), [l, u] = h(""), [c, b] = h([{ id: "evt1", event: "contact.updated", status: "Entregue", code: 200, time: "12 dez, 10:42" }, { id: "evt2", event: "campaign.completed", status: "Falha", code: 503, time: "12 dez, 09:18" }, { id: "evt3", event: "contact.created", status: "Entregue", code: 200, time: "11 dez, 16:05" }]);
  return /* @__PURE__ */ a(J, { title: "Webhooks e eventos", description: "Acompanhe a comunicação entre os serviços do seu produto.", action: /* @__PURE__ */ a(d, { size: "sm", onClick: () => s(!0), children: [
    /* @__PURE__ */ e(v, { name: "plus", size: 15 }),
    "Adicionar endpoint"
  ] }), children: [
    /* @__PURE__ */ e(V, { children: "Endereços e entregas fictícios. Os testes não fazem chamadas de rede." }),
    /* @__PURE__ */ e("div", { className: "th-endpoints", children: r.map((o) => /* @__PURE__ */ a(B, { children: [
      /* @__PURE__ */ e(v, { name: "workflow", size: 23 }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("strong", { children: o.name }),
        /* @__PURE__ */ e("code", { children: o.url }),
        /* @__PURE__ */ e(w, { children: o.event })
      ] }),
      /* @__PURE__ */ a("label", { className: "th-switch-label", children: [
        /* @__PURE__ */ e("input", { type: "checkbox", checked: o.active, onChange: (x) => t(r.map((y) => y.id === o.id ? { ...y, active: x.target.checked } : y)) }),
        o.active ? "Ativo no demo" : "Pausado no demo"
      ] }),
      /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": `Remover ${o.name}`, onClick: () => t(r.filter((x) => x.id !== o.id)), children: /* @__PURE__ */ e(v, { name: "trash", size: 16 }) })
    ] }, o.id)) }),
    /* @__PURE__ */ e(ae, { title: "Entregas demonstrativas", data: c, searchable: !1, columns: [{ key: "event", label: "Evento" }, { key: "status", label: "Status", render: (o) => /* @__PURE__ */ e(X, { status: o.status }) }, { key: "code", label: "Resposta" }, { key: "time", label: "Horário" }, { key: "actions", label: "Ações", sortable: !1, render: (o) => /* @__PURE__ */ a("div", { className: "th-inline-actions", children: [
      /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => p(!0), children: "Ver payload" }),
      o.status === "Falha" && /* @__PURE__ */ e(d, { variant: "secondary", size: "sm", onClick: () => {
        b(c.map((x) => x.id === o.id ? { ...x, status: "Entregue", code: 200, time: "Agora" } : x)), u("Nova tentativa simulada com resposta 200.");
      }, children: "Tentar novamente" })
    ] }) }] }),
    /* @__PURE__ */ e(W, { children: l }),
    /* @__PURE__ */ e(j, { open: i, onOpenChange: s, title: "Novo endpoint demonstrativo", children: /* @__PURE__ */ a("form", { className: "th-form-stack", onSubmit: (o) => {
      o.preventDefault();
      const x = new FormData(o.currentTarget);
      t([...r, { id: H(), name: String(x.get("name")), url: String(x.get("url")), event: String(x.get("event")), active: !0 }]), s(!1);
    }, children: [
      /* @__PURE__ */ e(P, { name: "name", label: "Nome", required: !0 }),
      /* @__PURE__ */ e(P, { name: "url", type: "url", label: "URL fictícia", defaultValue: "https://api.exemplo.test/eventos", required: !0 }),
      /* @__PURE__ */ e(I, { name: "event", label: "Evento", options: ["contact.updated", "contact.created", "campaign.completed"].map((o) => ({ value: o, label: o })) }),
      /* @__PURE__ */ e(d, { type: "submit", children: "Salvar endpoint local" })
    ] }) }),
    /* @__PURE__ */ e(j, { open: n, onOpenChange: p, title: "Payload demonstrativo", children: /* @__PURE__ */ e(xe, { value: { id: "evt_demo_001", type: "contact.updated", timestamp: "2026-12-12T13:42:00Z", demo: !0, data: { id: "ct1", name: "Marina Oliveira", email: "marina@exemplo.test", status: "active" } } }) })
  ] });
}
function ea() {
  const [r, t] = h("Todas"), s = [{ id: "au1", actor: "Marina Costa", action: "Contato atualizado", resource: "Marina Oliveira", category: "Contatos", time: "12 dez, 10:42" }, { id: "au2", actor: "Gabriel Dias", action: "Rascunho salvo", resource: "Campanha de dezembro", category: "Campanhas", time: "12 dez, 10:18" }, { id: "au3", actor: "Marina Costa", action: "Convite demonstrativo", resource: "Clara Menezes", category: "Equipe", time: "11 dez, 16:32" }, { id: "au4", actor: "Gabriel Dias", action: "Arquivo adicionado", resource: "Guia de comunicação.pdf", category: "Conteúdo", time: "11 dez, 14:08" }, { id: "au5", actor: "Marina Costa", action: "Preferências alteradas", resource: "Estúdio Aurora", category: "Configuração", time: "10 dez, 09:30" }].filter((n) => r === "Todas" || n.category === r);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Registro de atividades", description: "Um histórico legível do que aconteceu no espaço demonstrativo.", actions: /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => ee("auditoria-demo.csv", de(s), "text/csv;charset=utf-8"), children: [
      /* @__PURE__ */ e(v, { name: "download", size: 16 }),
      "Exportar"
    ] }) }),
    /* @__PURE__ */ e(ne, { children: /* @__PURE__ */ e(I, { label: "Categoria", value: r, onChange: (n) => t(n.target.value), options: ["Todas", "Contatos", "Campanhas", "Equipe", "Conteúdo", "Configuração"].map((n) => ({ label: n, value: n })) }) }),
    /* @__PURE__ */ e(ae, { title: "Atividades fictícias", data: s, columns: [{ key: "actor", label: "Pessoa", render: (n) => /* @__PURE__ */ a("div", { className: "th-record-name", children: [
      /* @__PURE__ */ e(Z, { name: n.actor, size: "sm" }),
      /* @__PURE__ */ e("strong", { children: n.actor })
    ] }) }, { key: "action", label: "Ação" }, { key: "resource", label: "Recurso" }, { key: "category", label: "Categoria", render: (n) => /* @__PURE__ */ e(w, { children: n.category }) }, { key: "time", label: "Horário" }] }),
    /* @__PURE__ */ e(V, { children: "Histórico fictício para demonstrar filtros e apresentação. Não é um log de auditoria de produção." })
  ] });
}
function aa() {
  const [r, t] = $("th-demo-notifications", [{ id: "nt1", title: "A importação terminou", text: "24 contatos demonstrativos estão organizados na sua base.", group: "Hoje", read: !1, icon: "upload", route: "T13" }, { id: "nt2", title: "Sua campanha está pronta para revisão", text: "Dê um último olhar antes de salvar o próximo passo.", group: "Hoje", read: !1, icon: "mail", route: "T12" }, { id: "nt3", title: "Uma pessoa entrou na equipe", text: "Clara Menezes faz parte do espaço de exemplo.", group: "Ontem", read: !0, icon: "users", route: "T23" }]), [i, s] = h(!1), [n, p] = h(!1);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Suas notificações", description: "O que merece sua atenção, em um só lugar.", actions: /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => p(!0), children: [
      /* @__PURE__ */ e(v, { name: "settings", size: 16 }),
      "Preferências"
    ] }) }),
    /* @__PURE__ */ a(ne, { children: [
      /* @__PURE__ */ a("button", { className: `th-filter-chip ${i ? "th-selected" : ""}`, onClick: () => s(!i), children: [
        i ? "Somente não lidas" : "Todas as notificações",
        /* @__PURE__ */ e(v, { name: "filter", size: 14 })
      ] }),
      /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => t(r.map((l) => ({ ...l, read: !0 }))), children: "Marcar todas como lidas" })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-notification-center", children: [
      r.filter((l) => !i || !l.read).map((l) => /* @__PURE__ */ a("article", { className: l.read ? "" : "th-is-unread", children: [
        /* @__PURE__ */ e("span", { className: "th-notification-icon", children: /* @__PURE__ */ e(v, { name: l.icon, size: 21 }) }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ a("span", { children: [
            l.group,
            !l.read && /* @__PURE__ */ e(w, { tone: "brand", children: "Nova" })
          ] }),
          /* @__PURE__ */ e("h3", { children: l.title }),
          /* @__PURE__ */ e("p", { children: l.text }),
          /* @__PURE__ */ e("button", { className: "th-text-action", onClick: () => {
            t(r.map((u) => u.id === l.id ? { ...u, read: !0 } : u)), U(l.route);
          }, children: "Abrir detalhes" })
        ] }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": l.read ? "Marcar como não lida" : "Marcar como lida", onClick: () => t(r.map((u) => u.id === l.id ? { ...u, read: !u.read } : u)), children: /* @__PURE__ */ e(v, { name: l.read ? "mail" : "check", size: 17 }) })
      ] }, l.id)),
      !r.some((l) => !i || !l.read) && /* @__PURE__ */ e(ce, { title: "Tudo em dia por aqui.", description: "Você já leu todas as notificações demonstrativas.", icon: /* @__PURE__ */ e(v, { name: "checkCircle", size: 34 }) })
    ] }),
    /* @__PURE__ */ e(j, { open: n, onOpenChange: p, title: "Preferências de notificação", children: /* @__PURE__ */ a("div", { className: "th-form-stack", children: [
      /* @__PURE__ */ e("p", { children: "As preferências por assunto ficam na configuração do espaço." }),
      /* @__PURE__ */ e(d, { onClick: () => {
        p(!1), U("T22");
      }, children: "Abrir configurações" })
    ] }) })
  ] });
}
const ta = [
  { id: "cv1", name: "Marina Oliveira", company: "Estúdio Ponto", email: "marina@exemplo.test", channel: "Chat", status: "Aberta", unread: 2, messages: [{ id: "msg1", text: "Oi! Estamos organizando a nossa primeira campanha e surgiu uma dúvida.", direction: "in", time: "10:32" }, { id: "msg2", text: "Olá, Marina! Que bom falar com você. Me conta como podemos ajudar.", direction: "out", time: "10:33" }, { id: "msg3", text: "Consigo separar os contatos que chegaram pelo formulário?", direction: "in", time: "10:34" }] },
  { id: "cv2", name: "Gabriel Mendes", company: "Casa Horizonte", email: "gabriel@exemplo.test", channel: "WhatsApp", status: "Aberta", unread: 1, messages: [{ id: "msg4", text: "Olá! Queria entender melhor como organizar as tags dos clientes.", direction: "in", time: "09:48" }] },
  { id: "cv3", name: "Clara Santos", company: "Oficina Clara", email: "clara@exemplo.test", channel: "Email", status: "Resolvida", unread: 0, messages: [{ id: "msg5", text: "Deu tudo certo com a importação. Obrigada pela ajuda!", direction: "in", time: "Ontem" }, { id: "msg6", text: "Que bom, Clara. Conte com a gente na próxima etapa.", direction: "out", time: "Ontem" }] },
  { id: "cv4", name: "Rafael Lima", company: "Aurora Design", email: "rafael@exemplo.test", channel: "Chat", status: "Aberta", unread: 0, messages: [{ id: "msg7", text: "Posso adicionar mais uma pessoa à equipe?", direction: "in", time: "Ontem" }] }
];
function na({ conversations: r, onChange: t }) {
  const [i, s] = re(r, t, "th-demo-conversations", ta), [n, p] = h("cv1"), [l, u] = h(""), [c, b] = h("Todas"), [o, x] = h(""), [y, A] = h("reply"), [N, k] = h(!0), [O, M] = h([]), R = ie(null), S = i.find((f) => f.id === n), [D, G] = h(""), g = i.filter((f) => `${f.name} ${f.company}`.toLowerCase().includes(l.toLowerCase()) && (c === "Todas" || f.status === c)), z = (f) => {
    p(f), s(i.map((q) => q.id === f ? { ...q, unread: 0 } : q)), x(""), M([]);
  }, C = (f) => {
    if (f.preventDefault(), !S || !o.trim()) return;
    const q = { id: H(), text: o.trim(), direction: y === "note" ? "note" : "out", time: (/* @__PURE__ */ new Date()).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), attachments: O };
    s(i.map((m) => m.id === S.id ? { ...m, messages: [...m.messages, q] } : m)), x(""), M([]), G(y === "note" ? "Nota adicionada apenas à conversa demonstrativa." : "Resposta adicionada apenas à conversa demonstrativa. Nenhum envio externo.");
  };
  return /* @__PURE__ */ a("div", { className: `th-inbox ${N ? "th-inbox-with-context" : ""}`, children: [
    /* @__PURE__ */ a("aside", { className: "th-inbox-list", children: [
      /* @__PURE__ */ a("header", { children: [
        /* @__PURE__ */ a("h2", { children: [
          "Conversas ",
          /* @__PURE__ */ e(w, { tone: "brand", children: i.filter((f) => f.status === "Aberta").length })
        ] }),
        /* @__PURE__ */ e("p", { children: "O contexto muda a conversa." })
      ] }),
      /* @__PURE__ */ e(P, { label: "Buscar conversa", placeholder: "Nome ou empresa", value: l, onChange: (f) => u(f.target.value) }),
      /* @__PURE__ */ e(I, { label: "Status da conversa", value: c, onChange: (f) => b(f.target.value), options: ["Todas", "Aberta", "Resolvida"].map((f) => ({ value: f, label: f === "Aberta" ? "Abertas" : f === "Resolvida" ? "Resolvidas" : f })) }),
      /* @__PURE__ */ a("div", { className: "th-conversation-rows", children: [
        g.map((f) => /* @__PURE__ */ a("button", { className: n === f.id ? "th-selected" : "", onClick: () => z(f.id), children: [
          /* @__PURE__ */ e(Z, { name: f.name, size: "sm" }),
          /* @__PURE__ */ a("span", { children: [
            /* @__PURE__ */ e("strong", { children: f.name }),
            /* @__PURE__ */ e("small", { children: f.messages[f.messages.length - 1]?.text }),
            /* @__PURE__ */ a("em", { children: [
              f.channel,
              " • ",
              f.messages[f.messages.length - 1]?.time
            ] })
          ] }),
          f.unread > 0 && /* @__PURE__ */ e(w, { tone: "brand", children: f.unread })
        ] }, f.id)),
        !g.length && /* @__PURE__ */ e("p", { className: "th-quiet-empty", children: "Nenhuma conversa encontrada." })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-inbox-demo-label", children: [
        /* @__PURE__ */ e(v, { name: "info", size: 13 }),
        "Conversas fictícias"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-inbox-thread", children: S ? /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a("header", { children: [
        /* @__PURE__ */ e(Z, { name: S.name, size: "sm" }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("strong", { children: S.name }),
          /* @__PURE__ */ a("small", { children: [
            S.company,
            " • ",
            S.channel
          ] })
        ] }),
        /* @__PURE__ */ a(d, { variant: "secondary", size: "sm", onClick: () => s(i.map((f) => f.id === S.id ? { ...f, status: f.status === "Aberta" ? "Resolvida" : "Aberta" } : f)), children: [
          /* @__PURE__ */ e(v, { name: S.status === "Aberta" ? "check" : "message", size: 14 }),
          S.status === "Aberta" ? "Resolver" : "Reabrir"
        ] }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": N ? "Ocultar contexto do contato" : "Mostrar contexto do contato", onClick: () => k(!N), children: /* @__PURE__ */ e(v, { name: "panel-left", size: 17 }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-chat-messages", children: [
        /* @__PURE__ */ e("span", { className: "th-chat-day", children: "Conversa demonstrativa" }),
        S.messages.map((f) => /* @__PURE__ */ a("div", { className: `th-chat-message th-chat-${f.direction}`, children: [
          f.direction === "note" && /* @__PURE__ */ a("span", { className: "th-chat-note-label", children: [
            /* @__PURE__ */ e(v, { name: "lock", size: 11 }),
            "Nota interna"
          ] }),
          /* @__PURE__ */ e("p", { children: f.text }),
          f.attachments?.map((q, m) => /* @__PURE__ */ a("span", { className: "th-chat-attachment", children: [
            /* @__PURE__ */ e(v, { name: "file", size: 13 }),
            q
          ] }, `${q}-${m}`)),
          /* @__PURE__ */ a("small", { children: [
            f.time,
            f.direction === "out" && /* @__PURE__ */ e(v, { name: "checkCheck", size: 12 })
          ] })
        ] }, f.id))
      ] }),
      /* @__PURE__ */ a("form", { className: `th-chat-composer ${y === "note" ? "th-composer-note" : ""}`, onSubmit: C, children: [
        /* @__PURE__ */ a("div", { className: "th-chat-mode", children: [
          /* @__PURE__ */ e("button", { type: "button", className: y === "reply" ? "th-selected" : "", onClick: () => A("reply"), children: "Resposta" }),
          /* @__PURE__ */ a("button", { type: "button", className: y === "note" ? "th-selected" : "", onClick: () => A("note"), children: [
            /* @__PURE__ */ e(v, { name: "lock", size: 12 }),
            "Nota interna"
          ] })
        ] }),
        /* @__PURE__ */ e("textarea", { "aria-label": y === "note" ? "Escrever nota interna" : "Escrever resposta", value: o, onChange: (f) => x(f.target.value), placeholder: y === "note" ? "Um contexto para a equipe..." : "Escreva uma resposta acolhedora...", rows: 3, required: !0 }),
        O.length > 0 && /* @__PURE__ */ e("div", { className: "th-attachment-list", children: O.map((f, q) => /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ e(v, { name: "file", size: 12 }),
          f,
          /* @__PURE__ */ e("button", { type: "button", "aria-label": `Remover ${f}`, onClick: () => M(O.filter((m, T) => T !== q)), children: /* @__PURE__ */ e(v, { name: "x", size: 12 }) })
        ] }, `${f}-${q}`)) }),
        /* @__PURE__ */ a("footer", { children: [
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": "Selecionar anexo demonstrativo", onClick: () => R.current?.click(), children: /* @__PURE__ */ e(v, { name: "file", size: 17 }) }),
            /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": "Inserir saudação", onClick: () => x(`Olá, ${S.name.split(" ")[0]}! ${o}`), children: /* @__PURE__ */ e(v, { name: "sparkles", size: 17 }) }),
            /* @__PURE__ */ e("input", { type: "file", hidden: !0, multiple: !0, ref: R, onChange: (f) => {
              M([...O, ...Array.from(f.target.files ?? []).map((q) => q.name)]), f.target.value = "";
            } })
          ] }),
          /* @__PURE__ */ a(d, { type: "submit", size: "sm", disabled: !o.trim(), children: [
            y === "note" ? "Adicionar nota" : "Responder no demo",
            /* @__PURE__ */ e(v, { name: "send", size: 15 })
          ] })
        ] }),
        /* @__PURE__ */ e("small", { className: "th-chat-disclaimer", children: "Nenhuma mensagem ou arquivo sai deste navegador." })
      ] }),
      /* @__PURE__ */ e(W, { children: D })
    ] }) : /* @__PURE__ */ e(ce, { title: "Uma conversa começa com atenção.", description: "Escolha uma conversa na lista para conhecer o contexto.", icon: /* @__PURE__ */ e(K, { name: "contacts", size: 150 }) }) }),
    N && S && /* @__PURE__ */ a("aside", { className: "th-inbox-context", children: [
      /* @__PURE__ */ e(Z, { name: S.name, size: 60 }),
      /* @__PURE__ */ e("h3", { children: S.name }),
      /* @__PURE__ */ e("p", { children: S.company }),
      /* @__PURE__ */ e(X, { status: S.status }),
      /* @__PURE__ */ a("dl", { children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("dt", { children: "Email" }),
          /* @__PURE__ */ e("dd", { children: S.email })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("dt", { children: "Canal" }),
          /* @__PURE__ */ e("dd", { children: S.channel })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("dt", { children: "Responsável" }),
          /* @__PURE__ */ e("dd", { children: "Marina Costa" })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("dt", { children: "Tags" }),
          /* @__PURE__ */ a("dd", { children: [
            /* @__PURE__ */ e(w, { children: "Cliente" }),
            /* @__PURE__ */ e(w, { children: "Demonstração" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e("button", { className: "th-text-action", onClick: () => {
        try {
          localStorage.setItem("th-demo-selected-contact", "ct1");
        } catch {
        }
        U("T14");
      }, children: "Ver perfil de exemplo" }),
      /* @__PURE__ */ a("div", { className: "th-context-note", children: [
        /* @__PURE__ */ e(v, { name: "info", size: 16 }),
        /* @__PURE__ */ e("p", { children: "Um lugar para o que ajuda a equipe a dar continuidade." })
      ] })
    ] })
  ] });
}
function ia(r) {
  const t = [];
  let i = [], s = "", n = !1;
  const p = r.replace(/^\uFEFF/, ""), l = p.split(`
`)[0]?.includes(";") ? ";" : ",";
  for (let u = 0; u < p.length; u++) {
    const c = p[u];
    c === '"' ? n && p[u + 1] === '"' ? (s += '"', u++) : n = !n : c === l && !n ? (i.push(s.trim()), s = "") : (c === `
` || c === "\r") && !n ? (c === "\r" && p[u + 1] === `
` && u++, i.push(s.trim()), i.some(Boolean) && t.push(i), i = [], s = "") : s += c;
  }
  if (i.push(s.trim()), i.some(Boolean) && t.push(i), n) throw new Error("Há aspas sem fechamento no arquivo.");
  return t;
}
function Ae({ onImport: r }) {
  const [t, i] = h([]), [s, n] = h({ name: "0", email: "1", company: "2" }), [p, l] = h(""), [u, c] = h(""), [b, o] = h(!1), x = ie(null), [y, A] = h(0), N = ie(null);
  oe(() => () => {
    N.current && clearTimeout(N.current);
  }, []);
  const k = t[0] ?? [], O = t.slice(1), M = O.map((g) => ({ name: g[Number(s.name)] ?? "", email: g[Number(s.email)] ?? "", company: s.company === "-1" ? "" : g[Number(s.company)] ?? "" })), R = M.filter((g) => g.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.email)), S = R.filter((g, z, C) => C.findIndex((f) => f.email.toLowerCase() === g.email.toLowerCase()) === z), D = async (g) => {
    if (g) {
      if (c(""), o(!1), A(0), g.size > 1024 * 1024) {
        c("Use um arquivo CSV de até 1 MB nesta demonstração.");
        return;
      }
      try {
        const z = ia(await g.text());
        if (z.length < 2 || z[0].length < 2) throw new Error("Inclua um cabeçalho e pelo menos uma linha com nome e email.");
        i(z), l(g.name);
        const C = z[0].map((q) => q.toLowerCase().trim()), f = (q, m) => String(C.findIndex((T) => q.includes(T)) >= 0 ? C.findIndex((T) => q.includes(T)) : m);
        n({ name: f(["name", "nome", "nome completo"], 0), email: f(["email", "e-mail"], 1), company: f(["company", "empresa"], z[0].length > 2 ? 2 : -1) });
      } catch (z) {
        c(z instanceof Error ? z.message : "Não foi possível ler esse arquivo.");
      }
    }
  }, G = () => {
    A(40), N.current = setTimeout(() => {
      r?.(S), A(100), o(!0);
    }, 450);
  };
  return /* @__PURE__ */ a("div", { className: "th-import-export", children: [
    /* @__PURE__ */ e(V, { children: "Importação local. Use somente dados fictícios no exemplo." }),
    t.length ? b ? /* @__PURE__ */ a("div", { className: "th-import-success", children: [
      /* @__PURE__ */ e(v, { name: "checkCircle", size: 36 }),
      /* @__PURE__ */ a("h3", { children: [
        S.length,
        " registros válidos processados."
      ] }),
      /* @__PURE__ */ a("p", { children: [
        M.length - R.length,
        " linha(s) inválida(s) e ",
        R.length - S.length,
        " duplicidade(s) foram ignoradas."
      ] }),
      /* @__PURE__ */ e(Y, { value: 100, label: "Processamento local concluído" }),
      /* @__PURE__ */ e(d, { variant: "secondary", onClick: () => {
        i([]), o(!1), A(0);
      }, children: "Importar outro arquivo" }),
      /* @__PURE__ */ e(d, { variant: "ghost", onClick: () => ee("registros-validados.csv", de(S), "text/csv;charset=utf-8"), children: "Exportar registros validados" })
    ] }) : /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a("div", { className: "th-import-file", children: [
        /* @__PURE__ */ e(v, { name: "fileText", size: 22 }),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ e("strong", { children: p }),
          /* @__PURE__ */ a("small", { children: [
            O.length,
            " linhas encontradas"
          ] })
        ] }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => {
          i([]), A(0);
        }, children: "Trocar arquivo" })
      ] }),
      /* @__PURE__ */ e("h3", { children: "Onde está cada informação?" }),
      /* @__PURE__ */ e("div", { className: "th-form-grid", children: ["name", "email", "company"].map((g) => /* @__PURE__ */ e(I, { label: g === "name" ? "Nome" : g === "email" ? "Email" : "Empresa (opcional)", value: s[g], onChange: (z) => n({ ...s, [g]: z.target.value }), options: [...g === "company" ? [{ value: "-1", label: "Não importar" }] : [], ...k.map((z, C) => ({ label: z, value: String(C) }))] }, g)) }),
      /* @__PURE__ */ e("div", { className: "th-import-preview", children: /* @__PURE__ */ a("table", { children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { children: "Nome" }),
          /* @__PURE__ */ e("th", { children: "Email" }),
          /* @__PURE__ */ e("th", { children: "Empresa" }),
          /* @__PURE__ */ e("th", { children: "Validação" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: M.slice(0, 5).map((g, z) => /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("td", { children: g.name }),
          /* @__PURE__ */ e("td", { children: g.email }),
          /* @__PURE__ */ e("td", { children: g.company }),
          /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e(w, { tone: R.includes(g) ? "success" : "danger", children: R.includes(g) ? "Válido" : "Revisar" }) })
        ] }, z)) })
      ] }) }),
      /* @__PURE__ */ a("p", { className: "th-muted-copy", children: [
        S.length,
        " registros válidos e únicos. ",
        M.length - R.length,
        " linhas precisam de revisão."
      ] }),
      y > 0 && /* @__PURE__ */ e(Y, { value: y, label: "Processando demonstração" }),
      /* @__PURE__ */ a(d, { disabled: !S.length || y > 0 || s.name === s.email, onClick: G, children: [
        "Importar ",
        S.length,
        " registros no demo"
      ] }),
      s.name === s.email && /* @__PURE__ */ e(Q, { tone: "warning", children: "Escolha colunas diferentes para nome e email." })
    ] }) : /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a("button", { className: "th-import-dropzone", onClick: () => x.current?.click(), onDragOver: (g) => g.preventDefault(), onDrop: (g) => {
        g.preventDefault(), D(g.dataTransfer.files[0]);
      }, children: [
        /* @__PURE__ */ e(K, { name: "files", size: 120 }),
        /* @__PURE__ */ e("strong", { children: "Um arquivo, um novo começo." }),
        /* @__PURE__ */ e("span", { children: "Arraste um CSV ou clique para escolher." }),
        /* @__PURE__ */ e("small", { children: "Até 1 MB • Cabeçalhos na primeira linha" })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-import-options", children: [
        /* @__PURE__ */ a(d, { variant: "secondary", size: "sm", onClick: () => ee("modelo-contatos.csv", `name,email,company
Marina Exemplo,marina@exemplo.test,Estúdio Aurora
Gabriel Exemplo,gabriel@exemplo.test,Casa Horizonte
`, "text/csv;charset=utf-8"), children: [
          /* @__PURE__ */ e(v, { name: "download", size: 15 }),
          "Baixar modelo CSV"
        ] }),
        /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => {
          i([["name", "email", "company"], ["Marina Exemplo", "marina@exemplo.test", "Estúdio Aurora"], ["Gabriel Exemplo", "gabriel@exemplo.test", "Casa Horizonte"], ["Email incompleto", "email-invalido", "Oficina Clara"]]), l("exemplo-demonstrativo.csv");
        }, children: "Usar arquivo de exemplo" })
      ] })
    ] }),
    u && /* @__PURE__ */ e(Q, { tone: "danger", children: u }),
    /* @__PURE__ */ e("input", { type: "file", ref: x, accept: ".csv,text/csv", hidden: !0, onChange: (g) => {
      D(g.target.files?.[0]), g.target.value = "";
    } })
  ] });
}
const oa = { version: 1, title: "Vamos manter a conversa?", description: "Conte um pouco sobre você. As próximas boas ideias podem começar por aqui.", button: "Quero fazer parte", fields: [{ id: "field-name", key: "name", type: "text", label: "Seu nome", required: !0, placeholder: "Como podemos chamar você?" }, { id: "field-email", key: "email", type: "email", label: "Seu email", required: !0, placeholder: "voce@exemplo.test" }, { id: "field-consent", key: "consent", type: "checkbox", label: "Quero receber novidades e posso mudar essa escolha depois.", required: !0 }] };
function ze(r) {
  return !r || r.version !== 1 || typeof r.title != "string" || !r.title.trim() || typeof r.description != "string" || typeof r.button != "string" || !r.button.trim() || !Array.isArray(r.fields) || !r.fields.length || r.fields.length > 50 ? "Use o schema versão 1 com título, botão e entre 1 e 50 campos." : r.fields.some((t) => !t || typeof t.id != "string" || !t.id || typeof t.key != "string" || !/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(t.key) || typeof t.label != "string" || !t.label.trim() || typeof t.required != "boolean" || !["text", "email", "textarea", "select", "checkbox"].includes(t.type) || t.type === "select" && (!Array.isArray(t.options) || !t.options.length || t.options.some((i) => typeof i != "string" || !i.trim()))) ? "Revise os rótulos e identificadores dos campos. Campos de seleção precisam de opções válidas." : new Set(r.fields.map((t) => t.id)).size !== r.fields.length || new Set(r.fields.map((t) => t.key)).size !== r.fields.length ? "Cada campo precisa ter um identificador único." : "";
}
function sa({ schema: r, onChange: t }) {
  const [i, s] = re(r, t, "th-demo-form-schema", oa), [n, p] = h(i.fields[0]?.id ?? ""), [l, u] = h("fields"), [c, b] = h(!1), [o, x] = h(!1), [y, A] = h(""), [N, k] = h(null), [O, M] = h(""), R = ie(null), S = i.fields.find((m) => m.id === n), D = () => {
    const m = ze(i);
    return M(m), !m;
  }, G = [{ type: "text", label: "Texto", icon: "pencil" }, { type: "email", label: "Email", icon: "mail" }, { type: "textarea", label: "Texto longo", icon: "fileText" }, { type: "select", label: "Seleção", icon: "list" }, { type: "checkbox", label: "Aceite", icon: "checkCircle" }], g = (m) => {
    const T = H(), L = { id: T, key: `campo_${i.fields.length + 1}_${T.slice(0, 4)}`, type: m, label: G.find((te) => te.type === m)?.label ?? "Campo", required: !1, placeholder: "", ...m === "select" ? { options: ["Primeira opção", "Segunda opção"] } : {} };
    s({ ...i, fields: [...i.fields, L] }), p(T);
  }, z = (m) => {
    S && s({ ...i, fields: i.fields.map((T) => T.id === S.id ? { ...T, ...m } : T) });
  }, C = (m, T) => {
    const L = i.fields.findIndex((ve) => ve.id === m);
    if (L + T < 0 || L + T >= i.fields.length) return;
    const te = [...i.fields], [me] = te.splice(L, 1);
    te.splice(L + T, 0, me), s({ ...i, fields: te });
  }, f = async (m) => {
    if (m)
      try {
        if (m.size > 1e5) throw new Error("Use um JSON com até 100 KB.");
        const T = JSON.parse(await m.text()), L = ze(T);
        if (L) throw new Error(L);
        s(T), p(T.fields[0]?.id ?? ""), A("Schema importado e aplicado à prévia."), M("");
      } catch (T) {
        M(T instanceof Error ? T.message : "Arquivo inválido.");
      }
  }, q = (m) => m.type === "checkbox" ? /* @__PURE__ */ a("label", { className: "th-form-preview-check", children: [
    /* @__PURE__ */ e("input", { type: "checkbox", name: m.key, required: m.required }),
    m.label,
    m.required && /* @__PURE__ */ e("span", { children: "*" })
  ] }) : m.type === "textarea" ? /* @__PURE__ */ e(le, { label: m.label, name: m.key, placeholder: m.placeholder, required: m.required, rows: 3 }) : m.type === "select" ? /* @__PURE__ */ e(I, { label: m.label, name: m.key, required: m.required, options: [{ label: "Escolha uma opção", value: "" }, ...(m.options ?? []).map((T) => ({ value: T, label: T }))] }) : /* @__PURE__ */ e(P, { type: m.type, label: m.label, name: m.key, placeholder: m.placeholder, required: m.required });
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Criador de formulários", description: "Um começo acolhedor para a próxima conexão.", actions: /* @__PURE__ */ a(E, { children: [
      /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => {
        (o || D()) && x(!o);
      }, children: [
        /* @__PURE__ */ e(v, { name: o ? "pencil" : "eye", size: 16 }),
        o ? "Editar formulário" : "Testar formulário"
      ] }),
      /* @__PURE__ */ e(d, { onClick: () => {
        D() && A("Formulário salvo localmente. Todas as alterações já estão preservadas no navegador.");
      }, children: "Salvar formulário" })
    ] }) }),
    /* @__PURE__ */ e(V, { children: "Schema versionado, edição e envio de teste locais. Nenhum cadastro é enviado." }),
    /* @__PURE__ */ a("div", { className: "th-form-builder-toolbar", children: [
      /* @__PURE__ */ e(se, { value: l, onValueChange: u, items: [{ value: "fields", label: "Construção" }, { value: "appearance", label: "Conteúdo e aparência" }] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => b(!c), children: [
          /* @__PURE__ */ e(v, { name: c ? "grid" : "panel-left", size: 16 }),
          c ? "Prévia desktop" : "Prévia mobile"
        ] }),
        /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => {
          D() && ee("formulario-demo.json", JSON.stringify(i, null, 2), "application/json");
        }, children: [
          /* @__PURE__ */ e(v, { name: "download", size: 15 }),
          "Exportar"
        ] }),
        /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => R.current?.click(), children: [
          /* @__PURE__ */ e(v, { name: "upload", size: 15 }),
          "Importar"
        ] }),
        /* @__PURE__ */ e("input", { type: "file", accept: ".json,application/json", ref: R, hidden: !0, onChange: (m) => {
          f(m.target.files?.[0]), m.target.value = "";
        } })
      ] })
    ] }),
    O && /* @__PURE__ */ e(Q, { tone: "danger", children: O }),
    /* @__PURE__ */ a("div", { className: `th-form-builder ${o ? "th-form-builder-testing" : ""}`, children: [
      /* @__PURE__ */ e("aside", { className: "th-form-builder-palette", children: l === "fields" ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ e("h3", { children: "Monte a conversa" }),
        /* @__PURE__ */ e("p", { children: "Adicione os campos que fazem sentido." }),
        /* @__PURE__ */ e("div", { children: G.map((m) => /* @__PURE__ */ a("button", { onClick: () => g(m.type), children: [
          /* @__PURE__ */ e(v, { name: m.icon, size: 20 }),
          /* @__PURE__ */ e("span", { children: m.label }),
          /* @__PURE__ */ e(v, { name: "plus", size: 13 })
        ] }, m.type)) }),
        /* @__PURE__ */ e("small", { children: "Arraste os campos na prévia ou use as setas para mudar a ordem." })
      ] }) : /* @__PURE__ */ a("div", { className: "th-form-stack", children: [
        /* @__PURE__ */ e("h3", { children: "A primeira impressão" }),
        /* @__PURE__ */ e(P, { label: "Título", value: i.title, onChange: (m) => s({ ...i, title: m.target.value }) }),
        /* @__PURE__ */ e(le, { label: "Descrição", value: i.description, onChange: (m) => s({ ...i, description: m.target.value }), rows: 4 }),
        /* @__PURE__ */ e(P, { label: "Texto do botão", value: i.button, onChange: (m) => s({ ...i, button: m.target.value }) }),
        /* @__PURE__ */ e("p", { className: "th-muted-copy", children: "As cores e fontes seguem o tema do design system." })
      ] }) }),
      /* @__PURE__ */ e("div", { className: "th-form-builder-canvas", children: /* @__PURE__ */ a("div", { className: `th-form-preview ${c ? "th-preview-mobile" : ""}`, children: [
        /* @__PURE__ */ e("div", { className: "th-form-preview-brand", children: /* @__PURE__ */ e(fe, {}) }),
        /* @__PURE__ */ e("h2", { children: i.title }),
        /* @__PURE__ */ e("p", { children: i.description }),
        /* @__PURE__ */ a("form", { onSubmit: (m) => {
          if (m.preventDefault(), !o) return;
          const T = Object.fromEntries(new FormData(m.currentTarget));
          k(T), A("Formulário validado. Dados disponíveis apenas na prévia local.");
        }, children: [
          i.fields.map((m, T) => o ? /* @__PURE__ */ e("div", { className: "th-form-preview-field", children: q(m) }, m.id) : /* @__PURE__ */ a("div", { className: `th-form-editable-field ${n === m.id ? "th-selected" : ""}`, draggable: !0, onDragStart: (L) => L.dataTransfer.setData("text/plain", m.id), onDragOver: (L) => L.preventDefault(), onDrop: (L) => {
            L.preventDefault();
            const te = L.dataTransfer.getData("text/plain"), me = i.fields.findIndex((ve) => ve.id === te);
            me >= 0 && C(te, T - me);
          }, onClick: () => p(m.id), children: [
            /* @__PURE__ */ a("div", { className: "th-form-field-controls", children: [
              /* @__PURE__ */ e("button", { type: "button", "aria-label": `Selecionar ${m.label}`, onClick: () => p(m.id), children: /* @__PURE__ */ e(v, { name: "grip", size: 14 }) }),
              /* @__PURE__ */ e("span", { children: m.type }),
              /* @__PURE__ */ e("button", { type: "button", disabled: T === 0, "aria-label": `Mover ${m.label} para cima`, onClick: () => C(m.id, -1), children: /* @__PURE__ */ e(v, { name: "arrowUp", size: 13 }) }),
              /* @__PURE__ */ e("button", { type: "button", disabled: T === i.fields.length - 1, "aria-label": `Mover ${m.label} para baixo`, onClick: () => C(m.id, 1), children: /* @__PURE__ */ e(v, { name: "arrowDown", size: 13 }) })
            ] }),
            /* @__PURE__ */ e("div", { className: "th-form-field-display", inert: !0, children: q(m) })
          ] }, m.id)),
          !i.fields.length && /* @__PURE__ */ e(ce, { compact: !0, title: "Sua conversa começa aqui.", description: "Adicione um campo no painel ao lado." }),
          /* @__PURE__ */ e(d, { type: o ? "submit" : "button", onClick: o ? void 0 : () => {
            D() && (x(!0), k(null));
          }, children: i.button || "Enviar" }),
          /* @__PURE__ */ e("small", { children: o ? "Envio demonstrativo, apenas no navegador." : "Clique no botão para testar a validação." })
        ] }),
        N && /* @__PURE__ */ a("div", { className: "th-form-submission", children: [
          /* @__PURE__ */ e(w, { tone: "success", children: "Formulário validado" }),
          /* @__PURE__ */ e(ke, { code: JSON.stringify(N, null, 2), language: "json", title: "Dados do teste local" })
        ] })
      ] }) }),
      !o && /* @__PURE__ */ e("aside", { className: "th-form-builder-properties", children: S ? /* @__PURE__ */ a(E, { children: [
        /* @__PURE__ */ e("span", { className: "th-eyebrow", children: "PROPRIEDADES DO CAMPO" }),
        /* @__PURE__ */ e("h3", { children: S.label }),
        /* @__PURE__ */ e(P, { label: "Rótulo", value: S.label, onChange: (m) => z({ label: m.target.value }) }),
        /* @__PURE__ */ e(P, { label: "Identificador", value: S.key, onChange: (m) => z({ key: m.target.value.replace(/[^a-zA-Z0-9_]/g, "") }), hint: "Usado no schema exportado." }),
        S.type !== "checkbox" && S.type !== "select" && /* @__PURE__ */ e(P, { label: "Texto de orientação", value: S.placeholder ?? "", onChange: (m) => z({ placeholder: m.target.value }) }),
        S.type === "select" && /* @__PURE__ */ e(le, { label: "Opções, uma por linha", value: (S.options ?? []).join(`
`), onChange: (m) => z({ options: m.target.value.split(`
`).filter(Boolean) }), rows: 5 }),
        /* @__PURE__ */ a("label", { className: "th-simple-check", children: [
          /* @__PURE__ */ e("input", { type: "checkbox", checked: S.required, onChange: (m) => z({ required: m.target.checked }) }),
          "Campo obrigatório"
        ] }),
        /* @__PURE__ */ a(d, { variant: "danger", size: "sm", onClick: () => {
          s({ ...i, fields: i.fields.filter((m) => m.id !== S.id) }), p(i.fields.find((m) => m.id !== S.id)?.id ?? "");
        }, children: [
          /* @__PURE__ */ e(v, { name: "trash", size: 15 }),
          "Remover campo"
        ] })
      ] }) : /* @__PURE__ */ e("p", { children: "Selecione um campo para editar suas propriedades." }) })
    ] }),
    /* @__PURE__ */ e(W, { children: y })
  ] });
}
const ra = [{ id: "dir-camp", name: "Campanhas", kind: "folder" }, { id: "dir-brand", name: "Identidade visual", kind: "folder" }, { id: "dir-guides", name: "Guias e conteúdo", kind: "folder" }, { id: "file-guide", name: "Guia de comunicação.pdf", kind: "document", url: "/demo.pdf", modified: "12 dez 2026", size: 248e3 }, { id: "file-audio", name: "Mensagem de boas vindas.wav", kind: "audio", url: "/demo-audio.wav", modified: "10 dez 2026", size: 176e3, parentId: "dir-camp" }];
function la() {
  const [r, t] = h(ra);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Sua biblioteca", description: "Um lugar para as imagens, documentos e ideias que sua equipe compartilha." }),
    /* @__PURE__ */ e(V, { children: "Arquivos selecionados ficam disponíveis nesta sessão. O armazenamento real pertence à aplicação consumidora." }),
    /* @__PURE__ */ e(Me, { items: r, onChange: t })
  ] });
}
const ca = { nodes: [{ id: "n1", position: { x: 40, y: 110 }, data: { label: "Novo contato na lista" } }, { id: "n2", position: { x: 310, y: 110 }, data: { label: "Esperar um dia" } }, { id: "n3", position: { x: 580, y: 110 }, data: { label: "Mensagem de boas vindas" } }], edges: [{ id: "e1", source: "n1", target: "n2" }, { id: "e2", source: "n2", target: "n3" }] };
function da() {
  const [r, t] = $("th-demo-workflow", ca), [i, s] = h(""), [n, p] = h(!1);
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Cada passo, no seu tempo.", description: "Desenhe a sequência de uma boa experiência. O contexto continua ao longo do caminho.", actions: /* @__PURE__ */ a(d, { onClick: () => {
      s("Fluxo salvo localmente. Nenhuma automação real foi ativada.");
    }, children: [
      /* @__PURE__ */ e(v, { name: "check", size: 16 }),
      "Salvar fluxo"
    ] }) }),
    /* @__PURE__ */ e(V, { children: "Editor de estrutura e propriedades. Não executa automações ou envia mensagens." }),
    /* @__PURE__ */ a("div", { className: "th-flow-summary", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(w, { tone: "brand", children: "BOAS VINDAS" }),
        /* @__PURE__ */ e("strong", { children: "Uma nova pessoa na sua comunidade" })
      ] }),
      /* @__PURE__ */ a(d, { variant: "secondary", size: "sm", onClick: () => p(!n), children: [
        n ? "Ocultar resumo" : "Ver resumo do fluxo",
        /* @__PURE__ */ e(v, { name: "eye", size: 15 })
      ] })
    ] }),
    n && /* @__PURE__ */ a(Q, { tone: "info", children: [
      "O exemplo tem ",
      r.nodes.length,
      " etapas e ",
      r.edges.length,
      " conexões. Adicione, conecte e configure os blocos no canvas."
    ] }),
    /* @__PURE__ */ e(Te, { value: r, onChange: t }),
    /* @__PURE__ */ e(W, { children: i })
  ] });
}
function ma() {
  const [r, t] = h("30"), [i, s] = h("Todos"), [n, p] = h("bar"), l = (r === "7" ? 0.35 : r === "90" ? 2.6 : 1) * (i === "Todos" ? 1 : i === "Email" ? 0.7 : 0.3), u = [{ label: "01 dez", value: 1280, secondary: 430 }, { label: "03 dez", value: 1640, secondary: 510 }, { label: "05 dez", value: 1480, secondary: 460 }, { label: "07 dez", value: 2100, secondary: 730 }, { label: "09 dez", value: 1860, secondary: 610 }, { label: "11 dez", value: 2480, secondary: 890 }].map((b) => ({ ...b, value: Math.round(b.value * l), secondary: Math.round(b.secondary * l) })), c = u.map((b, o) => ({ id: `rp${o}`, date: b.label, delivered: b.value, engaged: b.secondary, rate: `${(b.secondary / b.value * 100).toFixed(1).replace(".", ",")}%` }));
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Clareza para a próxima decisão.", description: "Acompanhe os sinais que ajudam a entender o caminho da sua operação.", actions: /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => ee("relatorio-demo.csv", de(c), "text/csv;charset=utf-8"), children: [
      /* @__PURE__ */ e(v, { name: "download", size: 16 }),
      "Exportar relatório"
    ] }) }),
    /* @__PURE__ */ e(V, { children: "Dados simulados. Os filtros recalculam os valores demonstrativos." }),
    /* @__PURE__ */ a(ne, { children: [
      /* @__PURE__ */ e(I, { label: "Período", value: r, onChange: (b) => t(b.target.value), options: [{ value: "7", label: "Últimos 7 dias" }, { value: "30", label: "Últimos 30 dias" }, { value: "90", label: "Últimos 90 dias" }] }),
      /* @__PURE__ */ e(I, { label: "Canal", value: i, onChange: (b) => s(b.target.value), options: ["Todos", "Email", "WhatsApp"].map((b) => ({ value: b, label: b === "Todos" ? "Todos os canais" : b })) })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-metric-grid", children: [
      /* @__PURE__ */ e(_, { label: "Mensagens entregues", value: u.reduce((b, o) => b + o.value, 0).toLocaleString("pt-BR"), change: "8,2%", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Interações", value: u.reduce((b, o) => b + o.secondary, 0).toLocaleString("pt-BR"), change: "12,4%", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Taxa de entrega", value: "98,6%", change: "0,8 ponto", trend: "up" }),
      /* @__PURE__ */ e(_, { label: "Novos contatos", value: Math.round(240 * l), change: "6,1%", trend: "up" })
    ] }),
    /* @__PURE__ */ e(B, { className: "th-report-chart", children: /* @__PURE__ */ e(J, { title: "O ritmo das conversas", action: /* @__PURE__ */ e(I, { "aria-label": "Tipo de gráfico", value: n, onChange: (b) => p(b.target.value), options: [{ value: "bar", label: "Barras" }, { value: "line", label: "Linhas" }, { value: "area", label: "Área" }] }), children: /* @__PURE__ */ e(Se, { type: n, data: u, title: "Mensagens e interações demonstrativas", height: 270, series: [{ key: "value", label: "Mensagens" }, { key: "secondary", label: "Interações" }] }) }) }),
    /* @__PURE__ */ e(ae, { title: "Detalhamento do período", data: c, searchable: !1, pageSize: 8, columns: [{ key: "date", label: "Período" }, { key: "delivered", label: "Entregues", render: (b) => b.delivered.toLocaleString("pt-BR") }, { key: "engaged", label: "Interações", render: (b) => b.engaged.toLocaleString("pt-BR") }, { key: "rate", label: "Engajamento" }] })
  ] });
}
function ha() {
  const [r, t] = $("th-demo-processing", [{ id: "job1", title: "Organização dos contatos", description: "Validar e preparar os registros do arquivo de exemplo.", progress: 100, status: "Concluído" }, { id: "job2", title: "Relatório da operação", description: "Reunir os indicadores demonstrativos do período.", progress: 0, status: "Fila" }, { id: "job3", title: "Preparação dos arquivos", description: "Uma falha simulada para demonstrar a recuperação.", progress: 46, status: "Falha" }]), [i, s] = h(!1);
  return oe(() => {
    if (!i) return;
    const n = window.setInterval(() => {
      t((p) => {
        const l = p.find((u) => u.status === "Em andamento" || u.status === "Fila");
        return l ? p.map((u) => u.id === l.id ? { ...u, progress: Math.min(100, u.progress + 17), status: u.progress + 17 >= 100 ? "Concluído" : "Em andamento" } : u) : p;
      });
    }, 420);
    return () => clearInterval(n);
  }, [i, t]), oe(() => {
    i && !r.some((n) => n.status === "Fila" || n.status === "Em andamento") && s(!1);
  }, [r, i]), /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Tudo tem seu tempo.", description: "Acompanhe o progresso e retome o que precisa de atenção.", actions: /* @__PURE__ */ a(d, { onClick: () => s(!i), disabled: !r.some((n) => n.status === "Fila" || n.status === "Em andamento"), children: [
      /* @__PURE__ */ e(v, { name: i ? "clock" : "play", size: 16 }),
      i ? "Pausar demonstração" : "Processar fila demo"
    ] }) }),
    /* @__PURE__ */ e(V, { children: "Processamento simulado no navegador. Nenhum trabalho é executado no servidor." }),
    /* @__PURE__ */ a("div", { className: "th-metric-grid th-metric-grid-3", children: [
      /* @__PURE__ */ e(_, { label: "Na fila", value: r.filter((n) => n.status === "Fila").length }),
      /* @__PURE__ */ e(_, { label: "Concluídos", value: r.filter((n) => n.status === "Concluído").length }),
      /* @__PURE__ */ e(_, { label: "Precisam de atenção", value: r.filter((n) => n.status === "Falha").length })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-task-list", children: r.map((n) => /* @__PURE__ */ a(B, { children: [
      /* @__PURE__ */ e("span", { className: `th-task-icon th-task-${n.status === "Falha" ? "error" : "normal"}`, children: /* @__PURE__ */ e(v, { name: n.status === "Concluído" ? "checkCircle" : n.status === "Falha" ? "warning" : "clock", size: 24 }) }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("h3", { children: n.title }),
          /* @__PURE__ */ e(X, { status: n.status })
        ] }),
        /* @__PURE__ */ e("p", { children: n.description }),
        /* @__PURE__ */ e(Y, { value: n.progress, label: "Progresso" })
      ] }),
      n.status === "Falha" ? /* @__PURE__ */ e(d, { variant: "secondary", size: "sm", onClick: () => {
        t(r.map((p) => p.id === n.id ? { ...p, status: "Fila", progress: 0 } : p)), s(!0);
      }, children: "Tentar novamente" }) : n.status === "Concluído" ? /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => ee(`${n.id}-resultado-demo.json`, JSON.stringify({ demo: !0, id: n.id, status: "concluído", title: n.title }, null, 2), "application/json"), children: [
        /* @__PURE__ */ e(v, { name: "download", size: 15 }),
        "Resultado"
      ] }) : /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => t(r.filter((p) => p.id !== n.id)), children: "Cancelar" })
    ] }, n.id)) }),
    /* @__PURE__ */ a(d, { variant: "secondary", onClick: () => t([...r, { id: H(), title: "Novo processamento demonstrativo", description: "Exemplo adicionado à fila local.", progress: 0, status: "Fila" }]), children: [
      /* @__PURE__ */ e(v, { name: "plus", size: 16 }),
      "Adicionar à fila"
    ] })
  ] });
}
function ua() {
  const [r, t] = h("GET"), [i, s] = h("/v1/contacts"), [n, p] = h("success"), [l, u] = h(`{
  "name": "Marina Costa",
  "email": "marina@exemplo.test"
}`), [c, b] = h([{ id: "q1", key: "limit", value: "10", enabled: !0 }]), [o, x] = h(null), [y, A] = h(!1), [N, k] = h(""), [O, M] = $("th-demo-api-history", []), R = ie(null);
  oe(() => () => {
    R.current && clearTimeout(R.current);
  }, []);
  const S = () => {
    if (k(""), !i.startsWith("/")) {
      k("Use um caminho relativo, como /v1/contacts.");
      return;
    }
    let g = {};
    if (r !== "GET" && r !== "DELETE")
      try {
        g = JSON.parse(l);
      } catch {
        k("O corpo precisa ser um JSON válido.");
        return;
      }
    A(!0), R.current = setTimeout(() => {
      const z = n === "success" ? r === "POST" ? 201 : 200 : n === "validation" ? 422 : 503, C = z >= 400 ? { status: z, demo: !0, error: z === 422 ? "validation_error" : "service_unavailable", message: z === 422 ? "Informe um email válido no corpo da requisição." : "Indisponibilidade simulada. Nenhum serviço externo foi acessado." } : { status: z, demo: !0, method: r, path: i, data: r === "GET" ? ue.slice(0, Math.min(Number(c.find((f) => f.key === "limit" && f.enabled)?.value) || 3, 5)).map((f) => ({ id: f.id, name: f.name, email: f.email })) : r === "DELETE" ? { removed: !0, id: "ct_demo" } : { id: "ct_demo_created", ...typeof g == "object" && g ? g : {} }, meta: { duration_ms: 128, simulated: !0 } };
      x(C), M([{ id: H(), method: r, path: i, status: z }, ...O].slice(0, 8)), A(!1);
    }, 600);
  }, D = c.filter((g) => g.enabled && g.key.trim()).map((g) => `${encodeURIComponent(g.key)}=${encodeURIComponent(g.value)}`).join("&"), G = `curl -X ${r} 'https://api.exemplo.test${i}${D ? `?${D}` : ""}' \\
  -H 'Authorization: Bearer DEMO_TOKEN_FICTICIO'${r === "POST" || r === "PATCH" ? ` \\
  -H 'Content-Type: application/json' \\
  -d '${l.replaceAll("'", "'\\''")}'` : ""}`;
  return /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(F, { title: "Playground de API", description: "Explore requisições e respostas sem conectar um serviço externo." }),
    /* @__PURE__ */ e(V, { children: "Nenhuma requisição de rede é realizada. Endpoint, token e respostas são fictícios." }),
    /* @__PURE__ */ a("div", { className: "th-api-request-line", children: [
      /* @__PURE__ */ e(I, { "aria-label": "Método HTTP", value: r, onChange: (g) => t(g.target.value), options: ["GET", "POST", "PATCH", "DELETE"].map((g) => ({ value: g, label: g })) }),
      /* @__PURE__ */ e(P, { "aria-label": "Caminho da API fictícia", value: i, onChange: (g) => s(g.target.value) }),
      /* @__PURE__ */ a(d, { onClick: S, loading: y, children: [
        "Simular requisição",
        /* @__PURE__ */ e(v, { name: "play", size: 16 })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-api-layout", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(J, { title: "Parâmetros", action: /* @__PURE__ */ a(d, { variant: "ghost", size: "sm", onClick: () => b([...c, { id: H(), key: "", value: "", enabled: !0 }]), children: [
          /* @__PURE__ */ e(v, { name: "plus", size: 14 }),
          "Parâmetro"
        ] }), children: /* @__PURE__ */ e("div", { className: "th-api-params", children: c.map((g) => /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("input", { type: "checkbox", "aria-label": `Ativar parâmetro ${g.key || "sem nome"}`, checked: g.enabled, onChange: (z) => b(c.map((C) => C.id === g.id ? { ...C, enabled: z.target.checked } : C)) }),
          /* @__PURE__ */ e(P, { "aria-label": "Nome do parâmetro", value: g.key, placeholder: "Nome", onChange: (z) => b(c.map((C) => C.id === g.id ? { ...C, key: z.target.value } : C)) }),
          /* @__PURE__ */ e(P, { "aria-label": `Valor de ${g.key}`, value: g.value, placeholder: "Valor", onChange: (z) => b(c.map((C) => C.id === g.id ? { ...C, value: z.target.value } : C)) }),
          /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", "aria-label": `Remover parâmetro ${g.key}`, onClick: () => b(c.filter((z) => z.id !== g.id)), children: /* @__PURE__ */ e(v, { name: "x", size: 14 }) })
        ] }, g.id)) }) }),
        (r === "POST" || r === "PATCH") && /* @__PURE__ */ e(Pe, { label: "Corpo da requisição", value: l, onChange: u, language: "json", height: "220px" }),
        /* @__PURE__ */ e(I, { label: "Cenário demonstrativo", value: n, onChange: (g) => p(g.target.value), options: [{ value: "success", label: "Resposta de sucesso" }, { value: "validation", label: "Erro de validação (422)" }, { value: "unavailable", label: "Serviço indisponível (503)" }] }),
        N && /* @__PURE__ */ e(Q, { tone: "danger", children: N }),
        /* @__PURE__ */ e(ke, { code: G, language: "bash", title: "Exemplo de requisição" })
      ] }),
      /* @__PURE__ */ e("div", { className: "th-api-response", children: o ? /* @__PURE__ */ e(xe, { value: o, title: "Resposta simulada" }) : /* @__PURE__ */ e(ce, { title: "A resposta aparece por aqui.", description: "Escolha os parâmetros e simule uma requisição para explorar o retorno.", icon: /* @__PURE__ */ e(K, { name: "integrations", size: 140 }) }) })
    ] }),
    O.length > 0 && /* @__PURE__ */ e(J, { title: "Últimas simulações", action: /* @__PURE__ */ e(d, { variant: "ghost", size: "sm", onClick: () => M([]), children: "Limpar histórico" }), children: /* @__PURE__ */ e("div", { className: "th-api-history", children: O.map((g) => /* @__PURE__ */ a("button", { onClick: () => {
      t(g.method), s(g.path);
    }, children: [
      /* @__PURE__ */ e(w, { tone: "brand", children: g.method }),
      /* @__PURE__ */ e("code", { children: g.path }),
      /* @__PURE__ */ e(w, { tone: g.status < 400 ? "success" : "danger", children: g.status })
    ] }, g.id)) }) })
  ] });
}
function Na({ id: r }) {
  const [t, i] = h("start"), s = { P01: /* @__PURE__ */ e(we, { title: "Visão geral", children: /* @__PURE__ */ e(be, {}) }), P02: /* @__PURE__ */ e(_e, {}), P03: /* @__PURE__ */ e(je, {}), P04: /* @__PURE__ */ e(be, {}), P05: /* @__PURE__ */ e(He, {}), P06: /* @__PURE__ */ e(Ge, {}), P07: /* @__PURE__ */ e(We, {}), P08: /* @__PURE__ */ e(Qe, {}), P09: /* @__PURE__ */ e(Ze, {}), P10: /* @__PURE__ */ e(la, {}), P11: /* @__PURE__ */ e(na, {}), P12: /* @__PURE__ */ e(ye, {}), P13: /* @__PURE__ */ a(E, { children: [
    /* @__PURE__ */ e(se, { value: t, onValueChange: i, items: [{ value: "start", label: "Primeiro uso" }, { value: "list", label: "Listagem" }, { value: "editor", label: "Criação" }] }),
    t === "start" ? /* @__PURE__ */ e($e, { onChoose: () => i("editor") }) : t === "list" ? /* @__PURE__ */ e(Ve, { onCreate: () => i("editor") }) : /* @__PURE__ */ e(Ue, { onComplete: () => i("list") })
  ] }), P14: /* @__PURE__ */ e(Le, {}), P15: /* @__PURE__ */ e(Ke, {}), P16: /* @__PURE__ */ e(Xe, {}), P17: /* @__PURE__ */ e(Ye, {}), P18: /* @__PURE__ */ e(ea, {}), P19: /* @__PURE__ */ e(aa, {}), P20: /* @__PURE__ */ e(Ae, {}), P21: /* @__PURE__ */ e(da, {}), P22: /* @__PURE__ */ e(ma, {}), P23: /* @__PURE__ */ e(sa, {}), P24: /* @__PURE__ */ e(ha, {}), P25: /* @__PURE__ */ e(ua, {}) };
  return /* @__PURE__ */ e("div", { className: `th-pattern-scope ${["P01", "P05", "P06", "P11"].includes(r) ? "th-pattern-full" : ""}`, children: s[r] ?? /* @__PURE__ */ e(be, {}) });
}
export {
  ua as ApiPlayground,
  ea as AuditLog,
  He as AuthFlow,
  da as AutomationPattern,
  Ze as BillingPanel,
  Ue as CampaignEditor,
  Ve as CampaignList,
  $e as CampaignStart,
  je as ContactDetail,
  Le as ContactList,
  la as ContentLibrary,
  Ke as CredentialsPanel,
  be as Dashboard,
  sa as FormBuilder,
  Ae as ImportExport,
  na as Inbox,
  Xe as IntegrationsPanel,
  ye as MessageComposer,
  aa as NotificationCenter,
  Ge as OnboardingFlow,
  Na as PatternDemo,
  W as PatternFeedback,
  ha as ProcessingQueue,
  _e as RecordList,
  ma as ReportsPanel,
  We as SettingsPanel,
  Qe as TeamAccess,
  Ye as WebhooksPanel,
  Ie as campaignChannels,
  Ce as initialCampaigns,
  ue as initialContacts
};
