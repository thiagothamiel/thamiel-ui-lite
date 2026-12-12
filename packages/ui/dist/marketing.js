"use client";
import { jsxs as a, jsx as e, Fragment as x } from "react/jsx-runtime";
import w, { useState as m, useEffect as R } from "react";
import { Icon as d, Button as p, Dialog as C, TextField as f, TextArea as U, Avatar as k } from "./core.js";
import { Illustration as g } from "./illustrations.js";
import { navigateTemplate as u, useLocalState as D, DemoNotice as y, Brand as T } from "./layouts.js";
const E = () => u("T08"), A = () => u("T10");
function $({ variant: i = "mega", brand: n, onStart: r = E }) {
  const [o, t] = m(!1), [c, l] = m(!1);
  return /* @__PURE__ */ a("header", { className: "th-marketing-header", children: [
    /* @__PURE__ */ e("div", { className: "th-marketing-brand", children: n ?? /* @__PURE__ */ e(T, {}) }),
    /* @__PURE__ */ e("button", { className: "th-marketing-mobile", "aria-label": "Abrir menu", "aria-expanded": o, onClick: () => t(!o), children: /* @__PURE__ */ e(d, { name: o ? "x" : "menu" }) }),
    /* @__PURE__ */ a("nav", { className: `th-marketing-navigation ${o ? "th-open" : ""}`, "aria-label": "Navegação do site", children: [
      /* @__PURE__ */ a("div", { className: "th-mega-parent", children: [
        /* @__PURE__ */ a("button", { "aria-expanded": c, onClick: () => i === "mega" ? l(!c) : u("T02"), children: [
          "Produto ",
          i === "mega" && /* @__PURE__ */ e(d, { name: "chevron-down", size: 14 })
        ] }),
        c && /* @__PURE__ */ e("div", { className: "th-mega-menu", children: [{ title: "Campanhas que conectam", text: "Escolha o canal e prepare sua próxima conversa.", icon: "send", route: "T10" }, { title: "Todos os contatos, juntos", text: "Um histórico claro para cada relacionamento.", icon: "contact", route: "T13" }, { title: "Automação com propósito", text: "Organize etapas sem perder o toque pessoal.", icon: "workflow", route: "T18" }, { title: "Atendimento próximo", text: "O contexto certo para ajudar de verdade.", icon: "message-circle", route: "T17" }].map((h) => /* @__PURE__ */ a("button", { onClick: () => {
          l(!1), u(h.route);
        }, children: [
          /* @__PURE__ */ e(d, { name: h.icon }),
          /* @__PURE__ */ a("span", { children: [
            /* @__PURE__ */ e("strong", { children: h.title }),
            /* @__PURE__ */ e("small", { children: h.text })
          ] })
        ] }, h.route)) })
      ] }),
      /* @__PURE__ */ e("button", { onClick: () => u("T04"), children: "Integrações" }),
      /* @__PURE__ */ e("button", { onClick: () => u("T05"), children: "Conteúdo" }),
      /* @__PURE__ */ e("button", { onClick: () => u("T03"), children: "Preços" })
    ] }),
    /* @__PURE__ */ a("div", { className: `th-marketing-header-actions ${o ? "th-open" : ""}`, children: [
      /* @__PURE__ */ e("button", { className: "th-marketing-login", onClick: () => u("T07"), children: "Entrar" }),
      /* @__PURE__ */ e(p, { onClick: r, children: "Começar agora " })
    ] })
  ] });
}
function b({ eyebrow: i, title: n, description: r, children: o, align: t = "center", className: c = "" }) {
  return /* @__PURE__ */ a("section", { className: `th-marketing-section ${t === "left" ? "th-align-left" : ""} ${c}`, children: [
    /* @__PURE__ */ a("div", { className: "th-marketing-section-heading", children: [
      i && /* @__PURE__ */ e("p", { className: "th-eyebrow", children: i }),
      n && /* @__PURE__ */ e("h2", { children: n }),
      r && /* @__PURE__ */ e("p", { children: r })
    ] }),
    o
  ] });
}
function M({ variant: i = "campaigns", className: n = "" }) {
  const r = { campaigns: "Suas ideias, em movimento", contacts: "Pessoas antes dos números", automation: "Um próximo passo para cada pessoa", inbox: "O contexto muda a conversa", reports: "Clareza para a próxima decisão", forms: "O começo de uma boa conversa" };
  return /* @__PURE__ */ a("figure", { className: `th-product-scene th-scene-${i} ${n}`, "aria-label": `Prévia demonstrativa: ${r[i]}`, children: [
    /* @__PURE__ */ a("div", { className: "th-scene-window", children: [
      /* @__PURE__ */ a("div", { className: "th-scene-window-bar", children: [
        /* @__PURE__ */ e("span", {}),
        /* @__PURE__ */ e("span", {}),
        /* @__PURE__ */ e("span", {}),
        /* @__PURE__ */ e("small", { children: "aurora.thamiel.demo" }),
        /* @__PURE__ */ e(d, { name: "panel-left", size: 12 })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-scene-window-body", children: [
        /* @__PURE__ */ a("aside", { children: [
          /* @__PURE__ */ e("span", { className: "th-mini-logo", children: "a." }),
          /* @__PURE__ */ a("span", { className: "th-mini-nav th-current", children: [
            /* @__PURE__ */ e(d, { name: "house", size: 13 }),
            "Início"
          ] }),
          /* @__PURE__ */ a("span", { className: "th-mini-nav", children: [
            /* @__PURE__ */ e(d, { name: "contact", size: 13 }),
            "Contatos"
          ] }),
          /* @__PURE__ */ a("span", { className: "th-mini-nav", children: [
            /* @__PURE__ */ e(d, { name: "send", size: 13 }),
            "Campanhas"
          ] }),
          /* @__PURE__ */ a("span", { className: "th-mini-nav", children: [
            /* @__PURE__ */ e(d, { name: "workflow", size: 13 }),
            "Automação"
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "th-scene-main", children: [
          /* @__PURE__ */ a("div", { className: "th-scene-greeting", children: [
            /* @__PURE__ */ e("span", { children: "Seu espaço de trabalho" }),
            /* @__PURE__ */ a("b", { children: [
              "Bom dia, Marina ",
              /* @__PURE__ */ e("span", { className: "th-scene-sun", children: "✳" })
            ] })
          ] }),
          i === "contacts" ? /* @__PURE__ */ a(x, { children: [
            /* @__PURE__ */ a("div", { className: "th-mini-search", children: [
              /* @__PURE__ */ e(d, { name: "search", size: 12 }),
              "Encontre a próxima oportunidade"
            ] }),
            ["Marina Oliveira", "Gabriel Mendes", "Clara Santos"].map((o, t) => /* @__PURE__ */ a("div", { className: "th-mini-person", children: [
              /* @__PURE__ */ e(k, { name: o, size: "sm" }),
              /* @__PURE__ */ a("span", { children: [
                /* @__PURE__ */ e("b", { children: o }),
                /* @__PURE__ */ e("small", { children: ["Estúdio Ponto", "Casa Horizonte", "Oficina Clara"][t] })
              ] }),
              /* @__PURE__ */ e("span", { className: "th-mini-tag", children: "Ativo" })
            ] }, o))
          ] }) : i === "automation" ? /* @__PURE__ */ a("div", { className: "th-mini-flow", children: [
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ e(d, { name: "user-plus", size: 17 }),
              /* @__PURE__ */ e("b", { children: "Novo contato" }),
              /* @__PURE__ */ e("small", { children: "Entrou na lista de boas vindas" })
            ] }),
            /* @__PURE__ */ e("i", {}),
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ e(d, { name: "clock", size: 17 }),
              /* @__PURE__ */ e("b", { children: "Esperar um dia" })
            ] }),
            /* @__PURE__ */ e("i", {}),
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ e(d, { name: "mail", size: 17 }),
              /* @__PURE__ */ e("b", { children: "Uma mensagem de boas vindas" })
            ] })
          ] }) : i === "inbox" ? /* @__PURE__ */ a("div", { className: "th-mini-chat", children: [
            /* @__PURE__ */ e("p", { children: "Oi! Queria saber um pouco mais sobre o plano." }),
            /* @__PURE__ */ e("p", { children: "Claro, Marina. Conta para mim o que você precisa." }),
            /* @__PURE__ */ e("p", { children: "Estamos organizando a nossa primeira campanha." }),
            /* @__PURE__ */ a("div", { children: [
              "Escreva uma resposta... ",
              /* @__PURE__ */ e(d, { name: "send", size: 13 })
            ] })
          ] }) : i === "forms" ? /* @__PURE__ */ a("div", { className: "th-mini-form", children: [
            /* @__PURE__ */ e("h4", { children: "Vamos nos conhecer?" }),
            /* @__PURE__ */ a("label", { children: [
              "Seu nome",
              /* @__PURE__ */ e("span", { children: "Marina Costa" })
            ] }),
            /* @__PURE__ */ a("label", { children: [
              "Seu email",
              /* @__PURE__ */ e("span", { children: "marina@exemplo.test" })
            ] }),
            /* @__PURE__ */ e("span", { className: "th-mini-submit", children: "Quero saber mais " })
          ] }) : /* @__PURE__ */ a(x, { children: [
            /* @__PURE__ */ a("div", { className: "th-scene-metrics", children: [
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ e("span", { children: "Contatos ativos" }),
                /* @__PURE__ */ e("b", { children: "2.480" }),
                /* @__PURE__ */ e("small", { children: "↗ 12,8% neste mês" })
              ] }),
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ e("span", { children: "Taxa de abertura" }),
                /* @__PURE__ */ a("b", { children: [
                  "38,4",
                  /* @__PURE__ */ e("span", { children: "%" })
                ] }),
                /* @__PURE__ */ e("small", { children: "↗ 4,2 pontos" })
              ] })
            ] }),
            /* @__PURE__ */ a("div", { className: "th-mini-chart", children: [
              /* @__PURE__ */ a("div", { children: [
                /* @__PURE__ */ e("b", { children: "Relacionamentos que crescem" }),
                /* @__PURE__ */ e("small", { children: "Últimos 7 dias" })
              ] }),
              /* @__PURE__ */ e("div", { className: "th-mini-bars", children: [26, 39, 34, 54, 47, 69, 58, 74, 67, 88, 80, 97].map((o, t) => /* @__PURE__ */ e("i", { style: { height: `${o}%` } }, t)) }),
              /* @__PURE__ */ a("footer", { children: [
                /* @__PURE__ */ e("span", { children: "Seg" }),
                /* @__PURE__ */ e("span", { children: "Ter" }),
                /* @__PURE__ */ e("span", { children: "Qua" }),
                /* @__PURE__ */ e("span", { children: "Qui" }),
                /* @__PURE__ */ e("span", { children: "Sex" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-scene-floating th-scene-person", children: [
      /* @__PURE__ */ e(k, { name: "Marina Costa", size: "sm" }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("b", { children: "Uma nova conexão" }),
        /* @__PURE__ */ e("small", { children: "Marina entrou na sua comunidade" })
      ] }),
      /* @__PURE__ */ e("span", { className: "th-scene-check", children: /* @__PURE__ */ e(d, { name: "check", size: 12 }) })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-scene-floating th-scene-note", children: [
      /* @__PURE__ */ e("span", { className: "th-scene-note-icon", children: /* @__PURE__ */ e(d, { name: i === "automation" ? "workflow" : "mail", size: 22 }) }),
      /* @__PURE__ */ e("small", { children: i === "automation" ? "Seu fluxo está pronto" : "Campanha de boas vindas" }),
      /* @__PURE__ */ e("b", { children: i === "automation" ? "Cada etapa, no seu tempo." : "Uma mensagem. Muitas possibilidades." }),
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("span", { children: "Rascunho" }) })
    ] }),
    /* @__PURE__ */ e("figcaption", { children: "Interface e indicadores demonstrativos" })
  ] });
}
function O({ variant: i = "product", title: n = /* @__PURE__ */ a(x, { children: [
  "Boas conversas.",
  /* @__PURE__ */ e("br", {}),
  "Grandes possibilidades."
] }), description: r = "Aproxime sua marca das pessoas certas. Organize contatos, crie campanhas e acompanhe cada relacionamento em um só lugar.", primary: o, secondary: t, media: c, videoSrc: l, videoPoster: h }) {
  const [s, v] = m(!1);
  return /* @__PURE__ */ a("section", { className: `th-hero th-hero-${i}`, children: [
    /* @__PURE__ */ a("div", { className: "th-hero-copy", children: [
      /* @__PURE__ */ a("div", { className: "th-hero-kicker", children: [
        /* @__PURE__ */ e("span", {}),
        "FEITO PARA CONECTAR"
      ] }),
      /* @__PURE__ */ e("h1", { children: n }),
      /* @__PURE__ */ e("p", { children: r }),
      /* @__PURE__ */ a("div", { className: "th-hero-actions", children: [
        /* @__PURE__ */ e(p, { size: "lg", onClick: o?.onClick ?? E, children: o?.label ?? "Comece uma nova história" }),
        i === "video" ? /* @__PURE__ */ a(p, { variant: "ghost", onClick: () => v(!0), children: [
          /* @__PURE__ */ e(d, { name: "play", size: 17 }),
          "Conheça a experiência"
        ] }) : /* @__PURE__ */ a("button", { className: "th-text-action", onClick: t?.onClick ?? A, children: [
          t?.label ?? "Explorar demonstração",
          " "
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-hero-proof", children: [
        /* @__PURE__ */ e("div", { className: "th-avatar-stack", children: ["Marina Costa", "Lucas Dias", "Clara Silva"].map((N) => /* @__PURE__ */ e(k, { name: N, size: "sm" }, N)) }),
        /* @__PURE__ */ a("span", { children: [
          "Mais tempo para o que importa.",
          /* @__PURE__ */ e("small", { children: "Um produto fictício, uma experiência de verdade." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-hero-visual", children: i === "form" ? /* @__PURE__ */ e(P, { compact: !0, title: "Vamos conversar sobre sua próxima etapa?" }) : c ?? (i === "editorial" ? /* @__PURE__ */ a("div", { className: "th-hero-editorial-art", children: [
      /* @__PURE__ */ e(g, { name: "start", size: 330 }),
      /* @__PURE__ */ e("span", { children: "Boas ideias encontram seu caminho." })
    ] }) : i === "image" ? /* @__PURE__ */ a("div", { className: "th-hero-image-art", children: [
      /* @__PURE__ */ e(g, { name: "team", size: 340 }),
      /* @__PURE__ */ e("span", { children: "Mais perto. Mais simples." })
    ] }) : /* @__PURE__ */ e(M, {})) }),
    /* @__PURE__ */ a(C, { open: s, onOpenChange: v, title: "Conheça a experiência", description: l ? "Vídeo demonstrativo da biblioteca." : "Esta apresentação interativa substitui o vídeo no exemplo.", children: [
      l ? /* @__PURE__ */ e("video", { className: "th-hero-video", controls: !0, src: l, poster: h, children: /* @__PURE__ */ e("track", { kind: "captions", src: "/demo-captions.vtt", srcLang: "pt", label: "Português", default: !0 }) }) : /* @__PURE__ */ e(M, { variant: "contacts" }),
      /* @__PURE__ */ e(p, { onClick: () => {
        v(!1), A();
      }, children: "Abrir a demonstração" })
    ] })
  ] });
}
function j({ brands: i = ["PONTO", "casa viva", "margem", "orbita", "ESTÚDIO 21"], variant: n = "strip" }) {
  return /* @__PURE__ */ a("section", { className: `th-brand-strip th-brand-strip-${n}`, children: [
    /* @__PURE__ */ a("p", { children: [
      "Uma base para negócios",
      /* @__PURE__ */ e("br", {}),
      /* @__PURE__ */ e("strong", { children: "com personalidade." })
    ] }),
    /* @__PURE__ */ e("div", { children: i.map((r, o) => /* @__PURE__ */ a("span", { className: `th-demo-brand th-demo-brand-${o % 5}`, children: [
      /* @__PURE__ */ e("span", { "aria-hidden": "true", children: ["◒", "✳", "◈", "○", "◧"][o % 5] }),
      r
    ] }, r)) }),
    /* @__PURE__ */ e("small", { children: "Marcas fictícias para demonstração" })
  ] });
}
const V = [
  { title: "Conheça quem está do outro lado", description: "Contatos, preferências e histórico em uma visão que faz sentido.", icon: "contact", illustration: "contacts", action: () => u("T13") },
  { title: "Encontre o momento certo", description: "Prepare a mensagem e escolha como cada conversa deve começar.", icon: "send", illustration: "mail", action: () => u("T10") },
  { title: "Transforme contexto em ação", description: "Acompanhe os sinais e ajuste a próxima etapa com mais clareza.", icon: "chart-no-axes-combined", illustration: "reports", action: () => u("T20") }
];
function L({ items: i = V, variant: n = "grid" }) {
  return /* @__PURE__ */ e(b, { eyebrow: "MENOS DISTÂNCIA, MAIS RELAÇÃO", title: "Crescer fica melhor quando é junto.", description: "Ferramentas simples para o trabalho de hoje. Espaço para as ideias de amanhã.", children: /* @__PURE__ */ e("div", { className: `th-benefits th-benefits-${n}`, children: i.map((r, o) => /* @__PURE__ */ a("article", { children: [
    /* @__PURE__ */ a("span", { className: "th-benefit-number", children: [
      "0",
      o + 1
    ] }),
    r.illustration && /* @__PURE__ */ e(g, { name: r.illustration, size: 125 }),
    /* @__PURE__ */ e("h3", { children: r.title }),
    /* @__PURE__ */ e("p", { children: r.description }),
    /* @__PURE__ */ e("button", { className: "th-text-action", onClick: r.action ?? A, children: "Conhecer o recurso " })
  ] }, r.title)) }) });
}
function F({ reverse: i = !1, title: n = "Pessoas antes dos números.", description: r = "Reúna o que você precisa saber em um lugar tranquilo de trabalhar. Cada contato tem uma história. Sua equipe merece conhecer o contexto.", eyebrow: o = "CONTATOS E RELACIONAMENTOS", variant: t = "contacts", children: c }) {
  return /* @__PURE__ */ a("section", { className: `th-feature-section ${i ? "th-reverse" : ""}`, children: [
    /* @__PURE__ */ e("div", { className: "th-feature-visual", children: /* @__PURE__ */ e(M, { variant: t }) }),
    /* @__PURE__ */ a("div", { className: "th-feature-copy", children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: o }),
      /* @__PURE__ */ e("h2", { children: n }),
      /* @__PURE__ */ e("p", { children: r }),
      c ?? /* @__PURE__ */ a("ul", { children: [
        /* @__PURE__ */ a("li", { children: [
          /* @__PURE__ */ e(d, { name: "check", size: 16 }),
          "Uma visão organizada de cada contato"
        ] }),
        /* @__PURE__ */ a("li", { children: [
          /* @__PURE__ */ e(d, { name: "check", size: 16 }),
          "Informação compartilhada com a equipe"
        ] }),
        /* @__PURE__ */ a("li", { children: [
          /* @__PURE__ */ e(d, { name: "check", size: 16 }),
          "O próximo passo sempre à vista"
        ] })
      ] }),
      /* @__PURE__ */ e("button", { className: "th-text-action", onClick: () => u(t === "automation" ? "T18" : "T13"), children: "Veja como funciona " })
    ] })
  ] });
}
function B({ labels: i = ["Trabalho espalhado", "Contexto compartilhado"], rows: n = [{ title: "Contatos", before: "Informações em lugares diferentes", after: "Histórico e preferências reunidos" }, { title: "Campanhas", before: "Cada etapa começa do zero", after: "Estruturas prontas para adaptar" }, { title: "Equipe", before: "Dúvidas sobre a próxima ação", after: "Contexto e tarefas visíveis" }, { title: "Resultados", before: "Planilhas para reunir os números", after: "Indicadores no mesmo ambiente" }] }) {
  return /* @__PURE__ */ e(b, { eyebrow: "MAIS CLAREZA NO DIA A DIA", title: "Uma base comum muda o ritmo.", children: /* @__PURE__ */ e("div", { className: "th-comparison-table", children: /* @__PURE__ */ a("table", { children: [
    /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
      /* @__PURE__ */ e("th", { scope: "col", children: "No dia a dia" }),
      /* @__PURE__ */ e("th", { scope: "col", children: i[0] }),
      /* @__PURE__ */ e("th", { scope: "col", children: i[1] })
    ] }) }),
    /* @__PURE__ */ e("tbody", { children: n.map((r) => /* @__PURE__ */ a("tr", { children: [
      /* @__PURE__ */ e("th", { scope: "row", children: r.title }),
      /* @__PURE__ */ e("td", { children: r.before }),
      /* @__PURE__ */ a("td", { children: [
        /* @__PURE__ */ e(d, { name: "check", size: 16 }),
        r.after
      ] })
    ] }, r.title)) })
  ] }) }) });
}
function H({ items: i = [{ title: "Traga sua comunidade", description: "Organize os contatos e as informações que já fazem parte da sua história.", illustration: "contacts" }, { title: "Prepare a próxima conversa", description: "Escolha o canal, personalize a mensagem e revise com calma.", illustration: "mail" }, { title: "Aprenda a cada encontro", description: "Acompanhe os resultados e transforme contexto em novas ideias.", illustration: "data" }] }) {
  return /* @__PURE__ */ e(b, { eyebrow: "UM PASSO DE CADA VEZ", title: "Da primeira ideia à próxima conexão.", children: /* @__PURE__ */ e("ol", { className: "th-how-steps", children: i.map((n, r) => /* @__PURE__ */ a("li", { children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("span", { children: String(r + 1).padStart(2, "0") }),
      n.illustration && /* @__PURE__ */ e(g, { name: n.illustration, size: 130 })
    ] }),
    /* @__PURE__ */ e("h3", { children: n.title }),
    /* @__PURE__ */ e("p", { children: n.description })
  ] }, n.title)) }) });
}
function Q({ items: i = [{ value: "2.480", label: "contatos organizados", context: "na comunidade de exemplo" }, { value: "38,4%", label: "de abertura", context: "na campanha demonstrativa" }, { value: "12", label: "horas recuperadas", context: "estimativa fictícia do cenário" }] }) {
  return /* @__PURE__ */ a("section", { className: "th-results", children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "CLAREZA PARA SEGUIR" }),
      /* @__PURE__ */ a("h2", { children: [
        "Números que",
        /* @__PURE__ */ e("br", {}),
        "contam uma história."
      ] }),
      /* @__PURE__ */ e("p", { children: "Cenário fictício para apresentar o componente." })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-results-grid", children: i.map((n) => /* @__PURE__ */ a("article", { children: [
      /* @__PURE__ */ e("strong", { children: n.value }),
      /* @__PURE__ */ e("span", { children: n.label }),
      /* @__PURE__ */ e("small", { children: n.context })
    ] }, n.label)) })
  ] });
}
function G({ variant: i = "campaigns" }) {
  const [n, r] = m(i);
  return /* @__PURE__ */ e(b, { eyebrow: "CONHEÇA POR DENTRO", title: "O trabalho flui quando tudo conversa.", description: "Explore as áreas do produto em uma prévia ilustrativa.", children: /* @__PURE__ */ a("div", { className: "th-product-showcase", children: [
    /* @__PURE__ */ e("div", { className: "th-product-switcher", children: [{ id: "campaigns", label: "Campanhas" }, { id: "contacts", label: "Contatos" }, { id: "automation", label: "Automações" }, { id: "inbox", label: "Conversas" }, { id: "reports", label: "Relatórios" }, { id: "forms", label: "Formulários" }].map((o) => /* @__PURE__ */ e("button", { "aria-pressed": n === o.id, className: n === o.id ? "th-selected" : "", onClick: () => r(o.id), children: o.label }, o.id)) }),
    /* @__PURE__ */ e(M, { variant: n }),
    /* @__PURE__ */ e(p, { variant: "secondary", onClick: A, children: "Explorar a demonstração completa " })
  ] }) });
}
const q = [{ id: "essencial", name: "Essencial", price: 49, description: "Um bom começo para novas ideias.", features: ["1 espaço de trabalho", "2.500 contatos demonstrativos", "Campanhas e formulários", "Relatórios essenciais"] }, { id: "crescer", name: "Crescer", price: 129, description: "Mais espaço para o próximo capítulo.", features: ["3 espaços de trabalho", "10.000 contatos demonstrativos", "Automações e segmentação", "Equipe com até 5 pessoas"], featured: !0 }, { id: "conectar", name: "Conectar", price: 299, description: "Contexto compartilhado em toda a operação.", features: ["Espaços configuráveis", "50.000 contatos demonstrativos", "Permissões e auditoria", "Integrações e API"] }];
function Z({ onSelect: i, compact: n = !1 }) {
  const [r, o] = m(!1), [t, c] = m(null);
  return /* @__PURE__ */ a(b, { eyebrow: "CADA NEGÓCIO TEM SEU MOMENTO", title: "Um plano para o seu próximo passo.", description: "Preços fictícios para demonstrar a composição. Nenhuma contratação será realizada.", className: n ? "th-pricing-compact" : "", children: [
    /* @__PURE__ */ a("div", { className: "th-billing-toggle", children: [
      /* @__PURE__ */ e("button", { className: r ? "" : "th-selected", "aria-pressed": !r, onClick: () => o(!1), children: "Mensal" }),
      /* @__PURE__ */ a("button", { className: r ? "th-selected" : "", "aria-pressed": r, onClick: () => o(!0), children: [
        "Anual ",
        /* @__PURE__ */ e("span", { children: "20% menos" })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-pricing-grid", children: q.map((l) => /* @__PURE__ */ a("article", { className: `th-pricing-card ${l.featured ? "th-featured" : ""}`, children: [
      l.featured && /* @__PURE__ */ e("span", { className: "th-pricing-ribbon", children: "ESPAÇO PARA CRESCER" }),
      /* @__PURE__ */ e("h3", { children: l.name }),
      /* @__PURE__ */ e("p", { children: l.description }),
      /* @__PURE__ */ a("div", { className: "th-price", children: [
        /* @__PURE__ */ e("span", { children: "R$" }),
        /* @__PURE__ */ e("strong", { children: r ? Math.round(l.price * 0.8) : l.price }),
        /* @__PURE__ */ e("span", { children: "/ mês" })
      ] }),
      /* @__PURE__ */ e("small", { children: r ? `R$ ${Math.round(l.price * 0.8) * 12} por ano, neste exemplo` : "Exemplo de cobrança mensal" }),
      /* @__PURE__ */ a(p, { variant: l.featured ? "primary" : "secondary", onClick: () => i ? i(l.id) : c(l.name), children: [
        "Escolher ",
        l.name
      ] }),
      /* @__PURE__ */ e("ul", { children: l.features.map((h) => /* @__PURE__ */ a("li", { children: [
        /* @__PURE__ */ e(d, { name: "check", size: 15 }),
        h
      ] }, h)) })
    ] }, l.id)) }),
    /* @__PURE__ */ a(C, { open: !!t, onOpenChange: (l) => !l && c(null), title: `Plano ${t ?? ""}`, description: "Esta é uma escolha demonstrativa. Nenhum pagamento ou assinatura será criado.", children: [
      /* @__PURE__ */ e("p", { children: "Você pode continuar para conhecer a experiência inicial." }),
      /* @__PURE__ */ e(p, { onClick: () => {
        c(null), E();
      }, children: "Conhecer o espaço de trabalho" })
    ] })
  ] });
}
function X() {
  const i = [{ group: "Relacionamento", label: "Contatos", values: ["2.500", "10.000", "50.000"] }, { label: "Espaços de trabalho", values: ["1", "3", "Configuráveis"] }, { group: "Comunicação", label: "Campanhas e formulários", values: ["Incluído", "Incluído", "Incluído"] }, { label: "Automação", values: ["Básica", "Completa", "Completa"] }, { group: "Colaboração", label: "Pessoas na equipe", values: ["1", "5", "15"] }, { label: "Permissões e auditoria", values: ["—", "Papéis básicos", "Papéis configuráveis"] }];
  return /* @__PURE__ */ e(b, { title: "Os detalhes também importam.", description: "Matriz de recursos demonstrativa para comparar diferentes planos.", children: /* @__PURE__ */ e("div", { className: "th-comparison-table", children: /* @__PURE__ */ a("table", { children: [
    /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
      /* @__PURE__ */ e("th", { scope: "col", children: "Recursos" }),
      q.map((n) => /* @__PURE__ */ e("th", { scope: "col", children: n.name }, n.id))
    ] }) }),
    /* @__PURE__ */ e("tbody", { children: i.map((n) => /* @__PURE__ */ a(w.Fragment, { children: [
      n.group && /* @__PURE__ */ e("tr", { className: "th-plan-group", children: /* @__PURE__ */ e("th", { colSpan: 4, children: n.group }) }),
      /* @__PURE__ */ a("tr", { children: [
        /* @__PURE__ */ e("th", { scope: "row", children: n.label }),
        n.values.map((r, o) => /* @__PURE__ */ e("td", { children: r === "Incluído" ? /* @__PURE__ */ a(x, { children: [
          /* @__PURE__ */ e(d, { name: "check", size: 16 }),
          /* @__PURE__ */ e("span", { className: "th-sr-only", children: "Incluído" })
        ] }) : r }, o))
      ] })
    ] }, n.label)) })
  ] }) }) });
}
function W({ quote: i = "Quando a informação está no lugar certo, sobra energia para ouvir melhor. É esse tipo de clareza que queremos no nosso dia a dia.", author: n = "Marina Costa", role: r = "Fundadora do Estúdio Aurora", videoSrc: o }) {
  const [t, c] = m(!1);
  return /* @__PURE__ */ a("section", { className: "th-testimonial", children: [
    /* @__PURE__ */ a("div", { className: "th-testimonial-visual", children: [
      /* @__PURE__ */ e("span", { className: "th-quote-mark", children: "“" }),
      /* @__PURE__ */ e(g, { name: "team", size: 220 }),
      /* @__PURE__ */ e("span", { children: "HISTÓRIA DE EXEMPLO" })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "O TRABALHO GANHA OUTRO RITMO" }),
      /* @__PURE__ */ e("blockquote", { children: i }),
      /* @__PURE__ */ a("div", { className: "th-testimonial-author", children: [
        /* @__PURE__ */ e(k, { name: n }),
        /* @__PURE__ */ a("span", { children: [
          /* @__PURE__ */ e("strong", { children: n }),
          /* @__PURE__ */ a("small", { children: [
            r,
            " • Personagem fictícia"
          ] })
        ] }),
        o && /* @__PURE__ */ e(p, { variant: "secondary", "aria-label": "Assistir depoimento", onClick: () => c(!0), children: /* @__PURE__ */ e(d, { name: "play", size: 18 }) })
      ] })
    ] }),
    o && /* @__PURE__ */ e(C, { open: t, onOpenChange: c, title: "Depoimento", children: /* @__PURE__ */ e("video", { className: "th-testimonial-video", controls: !0, src: o }) })
  ] });
}
const z = [{ id: "proximidade", category: "Relacionamento", title: "Uma boa conversa começa antes da primeira mensagem.", excerpt: "Como organizar o contexto para criar relações mais próximas.", time: "6 min de leitura", illustration: "contacts" }, { id: "rotina", category: "Operação", title: "Pequenos ajustes, uma rotina muito mais leve.", excerpt: "Ideias para deixar seu trabalho mais claro e previsível.", time: "4 min de leitura", illustration: "automation" }, { id: "campanha", category: "Marketing", title: "A próxima campanha pode começar com uma pergunta.", excerpt: "Escute, organize as ideias e crie uma mensagem com propósito.", time: "5 min de leitura", illustration: "mail" }, { id: "dados", category: "Operação", title: "Os números ajudam quando a pergunta é boa.", excerpt: "Uma leitura simples dos indicadores que orientam a próxima etapa.", time: "7 min de leitura", illustration: "reports" }, { id: "equipe", category: "Relacionamento", title: "Uma equipe que compartilha contexto vai mais longe.", excerpt: "Informação acessível para conversas que continuam de onde pararam.", time: "3 min de leitura", illustration: "team" }, { id: "formularios", category: "Marketing", title: "Um formulário também pode ser acolhedor.", excerpt: "Peça o necessário e deixe claro o que acontece depois.", time: "4 min de leitura", illustration: "forms" }];
function S(i) {
  try {
    localStorage.setItem("th-demo-article", i);
  } catch {
  }
  u("T06");
}
function Y() {
  return /* @__PURE__ */ e(b, { eyebrow: "HISTÓRIAS PARA IMAGINAR", title: "Cada negócio encontra seu caminho.", description: "Cenários fictícios para mostrar diferentes aplicações.", children: /* @__PURE__ */ e("div", { className: "th-case-grid", children: [{ name: "Estúdio Aurora", title: "Um lugar para o contexto da equipe.", illustration: "team", color: "a" }, { name: "Casa Horizonte", title: "Mais proximidade em cada etapa.", illustration: "contacts", color: "b" }, { name: "Oficina Clara", title: "Uma rotina organizada para novas ideias.", illustration: "automation", color: "c" }].map((i, n) => /* @__PURE__ */ a("article", { children: [
    /* @__PURE__ */ a("div", { className: `th-case-image th-case-${i.color}`, children: [
      /* @__PURE__ */ e(g, { name: i.illustration, size: 180 }),
      /* @__PURE__ */ e("b", { children: i.name })
    ] }),
    /* @__PURE__ */ e("span", { children: "CENÁRIO DEMONSTRATIVO" }),
    /* @__PURE__ */ e("h3", { children: i.title }),
    /* @__PURE__ */ e("button", { className: "th-text-action", onClick: () => S(z[n].id), children: "Ler a história " })
  ] }, i.name)) }) });
}
const J = [{ id: "loja", name: "Loja online", category: "Comércio", icon: "shopping-bag", description: "Produtos e pedidos no contexto do relacionamento." }, { id: "planilhas", name: "Planilhas", category: "Dados", icon: "table-2", description: "Importe informações e organize sua primeira base." }, { id: "agenda", name: "Agenda", category: "Produtividade", icon: "calendar-days", description: "Acompanhe encontros e as próximas tarefas." }, { id: "site", name: "Seu site", category: "Marketing", icon: "globe", description: "Transforme interesse em uma nova conversa." }, { id: "banco", name: "Base de dados", category: "Dados", icon: "database", description: "Uma fonte organizada para os dados da operação." }, { id: "api", name: "API própria", category: "Desenvolvimento", icon: "braces", description: "Conecte os processos que fazem sentido para você." }];
function K({ compact: i = !1 }) {
  const [n, r] = m(""), [o, t] = m("Todas"), [c, l] = m(null), h = J.filter((s) => `${s.name} ${s.description}`.toLowerCase().includes(n.toLowerCase()) && (o === "Todas" || s.category === o));
  return /* @__PURE__ */ a(b, { eyebrow: "SEU ECOSSISTEMA, MAIS PRÓXIMO", title: "Conecte o que já faz parte do seu dia.", description: "Um catálogo demonstrativo de possibilidades de integração.", children: [
    /* @__PURE__ */ e("div", { className: "th-integration-search", children: /* @__PURE__ */ e(f, { label: "Buscar integração", placeholder: "O que você quer conectar?", value: n, onChange: (s) => r(s.target.value) }) }),
    !i && /* @__PURE__ */ e("div", { className: "th-category-tabs", children: ["Todas", "Dados", "Marketing", "Produtividade", "Comércio", "Desenvolvimento"].map((s) => /* @__PURE__ */ e("button", { className: o === s ? "th-selected" : "", onClick: () => t(s), children: s }, s)) }),
    /* @__PURE__ */ e("div", { className: "th-integration-grid", children: h.map((s) => /* @__PURE__ */ a("button", { className: "th-integration-card", onClick: () => l(s), children: [
      /* @__PURE__ */ e("span", { className: "th-integration-logo", children: /* @__PURE__ */ e(d, { name: s.icon, size: 27 }) }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("h3", { children: s.name }),
        /* @__PURE__ */ e("p", { children: s.description }),
        /* @__PURE__ */ e("small", { children: s.category })
      ] })
    ] }, s.id)) }),
    !h.length && /* @__PURE__ */ e("p", { className: "th-no-results", children: "Nenhuma integração encontrada. Tente outra busca." }),
    /* @__PURE__ */ a(C, { open: !!c, onOpenChange: (s) => !s && l(null), title: c?.name ?? "Integração", description: c?.description, children: [
      /* @__PURE__ */ e(y, { children: "Conector ilustrativo. Nenhum serviço externo será conectado." }),
      /* @__PURE__ */ e("p", { children: "Na aplicação real, este espaço recebe as instruções, credenciais e configuração do serviço escolhido." }),
      /* @__PURE__ */ e(p, { onClick: () => {
        l(null), u("T19");
      }, children: "Ver configuração demonstrativa" })
    ] })
  ] });
}
const _ = [{ question: "Posso adaptar a experiência ao meu negócio?", answer: "Sim. Os componentes recebem conteúdo, dados e ações por configuração. A aparência acompanha os tokens do tema escolhido." }, { question: "A demonstração envia mensagens de verdade?", answer: "Não. Todos os dados são fictícios. As ações de campanha, cobrança e autenticação são simuladas no navegador." }, { question: "Como funcionam as integrações?", answer: "As interfaces já mostram como configurar e acompanhar integrações. A conexão com serviços reais pertence ao projeto que utilizar a biblioteca." }, { question: "Preciso começar com todos os recursos?", answer: "Você pode adotar apenas os componentes necessários e acrescentar novos padrões conforme o produto evolui." }, { question: "O tema também muda as telas de plataforma?", answer: "Sim. A mesma configuração visual é usada nos componentes, blocos comerciais e telas de trabalho." }];
function ee({ items: i = _ }) {
  return /* @__PURE__ */ e(b, { eyebrow: "SEM PONTAS SOLTAS", title: "Talvez você esteja se perguntando.", children: /* @__PURE__ */ e("div", { className: "th-faq", children: i.map((n, r) => /* @__PURE__ */ a("details", { open: r === 0, children: [
    /* @__PURE__ */ a("summary", { children: [
      n.question,
      /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(d, { name: "plus", size: 19 }) })
    ] }),
    /* @__PURE__ */ e("p", { children: n.answer })
  ] }, n.question)) }) });
}
function ae({ title: i = "A próxima boa conversa pode começar agora.", description: n = "Um espaço organizado para suas ideias encontrarem as pessoas certas.", action: r, variant: o = "illustrated" }) {
  return /* @__PURE__ */ a("section", { className: `th-cta th-cta-${o}`, children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "VAMOS DAR O PRÓXIMO PASSO?" }),
      /* @__PURE__ */ e("h2", { children: i }),
      /* @__PURE__ */ e("p", { children: n }),
      /* @__PURE__ */ e(p, { size: "lg", onClick: r?.onClick ?? E, children: r?.label ?? "Conhecer a experiência" }),
      /* @__PURE__ */ e("small", { children: "Uma demonstração, sem contratação." })
    ] }),
    o === "illustrated" && /* @__PURE__ */ e(g, { name: "start", size: 255 })
  ] });
}
function P({ compact: i = !1, title: n = "Vamos falar sobre o seu próximo passo?", onSubmit: r }) {
  const [o, t] = m(!1), [c, l] = m("");
  return /* @__PURE__ */ e("div", { className: `th-lead-form ${i ? "th-lead-compact" : ""}`, children: o ? /* @__PURE__ */ a("div", { className: "th-form-success", children: [
    /* @__PURE__ */ e("span", { children: /* @__PURE__ */ e(d, { name: "check", size: 26 }) }),
    /* @__PURE__ */ e("h3", { children: "Tudo certo por aqui." }),
    /* @__PURE__ */ e("p", { children: "Seu formulário foi validado. Nenhum dado foi enviado a um serviço externo nesta demonstração." }),
    /* @__PURE__ */ e(p, { variant: "secondary", onClick: () => t(!1), children: "Preencher novamente" })
  ] }) : /* @__PURE__ */ a(x, { children: [
    /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "VAMOS NOS CONHECER" }),
    /* @__PURE__ */ e("h2", { children: n }),
    /* @__PURE__ */ a("form", { onSubmit: (s) => {
      s.preventDefault();
      const v = new FormData(s.currentTarget), N = { name: String(v.get("name") ?? "").trim(), email: String(v.get("email") ?? "").trim(), company: String(v.get("company") ?? "").trim() };
      if (!N.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(N.email)) {
        l("Preencha seu nome e um email válido para continuar.");
        return;
      }
      l(""), t(!0), r?.(N);
    }, children: [
      /* @__PURE__ */ e(f, { name: "name", label: "Seu nome", placeholder: "Como podemos chamar você?", required: !0 }),
      /* @__PURE__ */ e(f, { name: "email", type: "email", label: "Email de trabalho", placeholder: "voce@exemplo.test", required: !0 }),
      /* @__PURE__ */ e(f, { name: "company", label: "Empresa", placeholder: "Nome da sua empresa" }),
      c && /* @__PURE__ */ e("p", { className: "th-form-error", role: "alert", children: c }),
      /* @__PURE__ */ e(p, { type: "submit", children: "Quero conversar " }),
      /* @__PURE__ */ e("small", { children: "Formulário demonstrativo. Use dados fictícios." })
    ] })
  ] }) });
}
function ie({ variant: i = "editorial" }) {
  const [n, r] = m(!1);
  return /* @__PURE__ */ a("section", { className: `th-newsletter th-newsletter-${i}`, children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "UMA IDEIA BOA DE VEZ EM QUANDO" }),
      /* @__PURE__ */ e("h2", { children: "Vamos manter a conversa?" }),
      /* @__PURE__ */ e("p", { children: "Um exemplo de newsletter para quem gosta de fazer melhor." })
    ] }),
    /* @__PURE__ */ a("form", { onSubmit: (o) => {
      o.preventDefault(), r(!0);
    }, children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(f, { type: "email", name: "email", required: !0, label: "Seu email", placeholder: "voce@exemplo.test" }),
        /* @__PURE__ */ a(p, { type: "submit", disabled: n, children: [
          n ? "Inscrição demonstrada" : "Quero receber",
          n && /* @__PURE__ */ e(d, { name: "check", size: 17 })
        ] })
      ] }),
      /* @__PURE__ */ e("small", { "aria-live": "polite", children: n ? "Cadastro validado localmente. Nenhum email será enviado." : "Demonstração local. Use um email fictício." })
    ] })
  ] });
}
function ne({ compact: i = !1 }) {
  const [n, r] = m("Todos"), [o, t] = m(1), c = z.filter((s) => n === "Todos" || s.category === n), l = 3, h = Math.max(1, Math.ceil(c.length / l));
  return /* @__PURE__ */ a(b, { eyebrow: "IDEIAS PARA O PRÓXIMO PASSO", title: "Conteúdo para pensar e colocar em prática.", children: [
    !i && /* @__PURE__ */ e("div", { className: "th-category-tabs", children: ["Todos", "Relacionamento", "Marketing", "Operação"].map((s) => /* @__PURE__ */ e("button", { className: n === s ? "th-selected" : "", onClick: () => {
      r(s), t(1);
    }, children: s }, s)) }),
    /* @__PURE__ */ e("div", { className: "th-article-grid", children: c.slice((o - 1) * l, o * l).map((s, v) => /* @__PURE__ */ a("article", { children: [
      /* @__PURE__ */ e("button", { className: `th-article-image th-article-image-${v}`, "aria-label": `Ler ${s.title}`, onClick: () => S(s.id), children: /* @__PURE__ */ e(g, { name: s.illustration, size: 175 }) }),
      /* @__PURE__ */ a("div", { className: "th-article-meta", children: [
        /* @__PURE__ */ e("span", { children: s.category }),
        /* @__PURE__ */ e("small", { children: s.time })
      ] }),
      /* @__PURE__ */ e("h3", { children: /* @__PURE__ */ e("button", { onClick: () => S(s.id), children: s.title }) }),
      /* @__PURE__ */ e("p", { children: s.excerpt })
    ] }, s.id)) }),
    !i && h > 1 && /* @__PURE__ */ a("div", { className: "th-marketing-pagination", children: [
      /* @__PURE__ */ e(p, { variant: "secondary", disabled: o === 1, onClick: () => t(o - 1), children: "Anterior" }),
      /* @__PURE__ */ a("span", { children: [
        o,
        " de ",
        h
      ] }),
      /* @__PURE__ */ e(p, { variant: "secondary", disabled: o === h, onClick: () => t(o + 1), children: "Próxima" })
    ] })
  ] });
}
function oe({ articleId: i }) {
  const [n, r] = m(i);
  R(() => {
    if (i) {
      r(i);
      return;
    }
    try {
      r(localStorage.getItem("th-demo-article") ?? void 0);
    } catch {
    }
  }, [i]);
  const o = z.find((l) => l.id === n) ?? z[0], [t, c] = m(!1);
  return /* @__PURE__ */ a("article", { className: "th-editorial-article", children: [
    /* @__PURE__ */ e("button", { className: "th-text-action", onClick: () => u("T05"), children: "Todos os artigos" }),
    /* @__PURE__ */ a("header", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: o.category }),
      /* @__PURE__ */ e("h1", { children: o.title }),
      /* @__PURE__ */ e("p", { children: o.excerpt }),
      /* @__PURE__ */ a("div", { className: "th-editorial-byline", children: [
        /* @__PURE__ */ e(k, { name: "Clara Menezes", size: "sm" }),
        /* @__PURE__ */ a("span", { children: [
          "Clara Menezes",
          /* @__PURE__ */ a("small", { children: [
            "Autora fictícia • ",
            o.time
          ] })
        ] }),
        /* @__PURE__ */ a(p, { variant: "ghost", size: "sm", onClick: async () => {
          try {
            await navigator.clipboard.writeText(`${o.title}

${o.excerpt}`), c(!0);
          } catch {
            c(!1);
          }
        }, children: [
          t ? "Resumo copiado" : "Copiar resumo",
          /* @__PURE__ */ e(d, { name: "copy", size: 14 })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-editorial-cover", children: [
      /* @__PURE__ */ e(g, { name: o.illustration, size: 280 }),
      /* @__PURE__ */ e("span", { children: "Ideias que aproximam." })
    ] }),
    /* @__PURE__ */ a("div", { className: "th-editorial-layout", children: [
      /* @__PURE__ */ a("aside", { children: [
        /* @__PURE__ */ e("b", { children: "Neste artigo" }),
        /* @__PURE__ */ e("a", { href: "#th-article-context", children: "Comece pelo contexto" }),
        /* @__PURE__ */ e("a", { href: "#th-article-simple", children: "Deixe o próximo passo claro" }),
        /* @__PURE__ */ e("a", { href: "#th-article-learn", children: "Aprenda com a rotina" }),
        /* @__PURE__ */ e("small", { children: "Conteúdo original demonstrativo" })
      ] }),
      /* @__PURE__ */ a("div", { className: "th-editorial-body", children: [
        /* @__PURE__ */ e("p", { className: "th-article-intro", children: "O trabalho fica mais simples quando as pessoas entendem o que está acontecendo. Antes de escolher uma ferramenta ou escrever a próxima mensagem, vale organizar o contexto." }),
        /* @__PURE__ */ e("h2", { id: "th-article-context", children: "Comece pelo contexto." }),
        /* @__PURE__ */ e("p", { children: "Quem está do outro lado? O que essa pessoa já contou para a sua equipe? Qual dúvida ainda ficou aberta? Reunir essas respostas evita repetições e torna o atendimento mais atento." }),
        /* @__PURE__ */ e("p", { children: "Você não precisa de uma ficha enorme. Um nome, um interesse e o registro da última conversa já podem ajudar a dar continuidade com cuidado." }),
        /* @__PURE__ */ e("blockquote", { children: "Uma boa experiência é feita de pequenas continuidades." }),
        /* @__PURE__ */ e("h2", { id: "th-article-simple", children: "Deixe o próximo passo claro." }),
        /* @__PURE__ */ e("p", { children: "Cada tela, formulário ou mensagem deve ajudar a pessoa a entender o que pode fazer agora e o que vai acontecer depois. Isso vale para um convite, uma confirmação de cadastro ou um pedido de ajuda." }),
        /* @__PURE__ */ a("ul", { children: [
          /* @__PURE__ */ e("li", { children: "Use palavras que fazem parte do dia a dia da sua equipe." }),
          /* @__PURE__ */ e("li", { children: "Peça somente as informações necessárias para a etapa atual." }),
          /* @__PURE__ */ e("li", { children: "Confirme o resultado de cada ação com uma mensagem clara." })
        ] }),
        /* @__PURE__ */ e("h2", { id: "th-article-learn", children: "Aprenda com a rotina." }),
        /* @__PURE__ */ e("p", { children: "Observe as dúvidas que se repetem. Elas costumam mostrar onde o processo precisa de mais contexto, uma orientação melhor ou um passo a menos." }),
        /* @__PURE__ */ e("p", { children: "Uma base consistente permite melhorar esses detalhes sem reconstruir tudo. Você ganha tempo para cuidar do conteúdo, da operação e das relações que tornam o negócio único." }),
        /* @__PURE__ */ a("div", { className: "th-editorial-takeaway", children: [
          /* @__PURE__ */ e(d, { name: "sparkles", size: 23 }),
          /* @__PURE__ */ a("div", { children: [
            /* @__PURE__ */ e("b", { children: "Uma ideia para testar hoje" }),
            /* @__PURE__ */ e("p", { children: "Escolha uma etapa que costuma gerar dúvidas e escreva uma frase simples explicando o que acontece depois." })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function re({ message: i = "Uma nova base para suas próximas ideias. Conheça Thamiel UI Lite.", onAction: n = () => u("T02") }) {
  const [r, o] = m(!0);
  return r ? /* @__PURE__ */ a("div", { className: "th-announcement", children: [
    /* @__PURE__ */ a("button", { onClick: n, children: [
      /* @__PURE__ */ e("span", { children: "NOVIDADE" }),
      i
    ] }),
    /* @__PURE__ */ e("button", { "aria-label": "Fechar anúncio", onClick: () => o(!1), children: /* @__PURE__ */ e(d, { name: "x", size: 17 }) })
  ] }) : /* @__PURE__ */ e(p, { variant: "ghost", size: "sm", onClick: () => o(!0), children: "Mostrar anúncio novamente" });
}
function te() {
  const [i, n] = m(null);
  return /* @__PURE__ */ a(b, { align: "left", eyebrow: "PESSOAS FAZEM A DIFERENÇA", title: "Curiosidade para entender. Cuidado para construir.", description: "Uma equipe fictícia para demonstrar a página institucional. Cada pessoa traz uma perspectiva. A base em comum permite construir junto.", children: [
    /* @__PURE__ */ a("div", { className: "th-team-values", children: [
      /* @__PURE__ */ a("p", { children: [
        /* @__PURE__ */ e("strong", { children: "Clareza" }),
        "O próximo passo precisa fazer sentido."
      ] }),
      /* @__PURE__ */ a("p", { children: [
        /* @__PURE__ */ e("strong", { children: "Proximidade" }),
        "Há uma pessoa do outro lado de cada tela."
      ] }),
      /* @__PURE__ */ a("p", { children: [
        /* @__PURE__ */ e("strong", { children: "Continuidade" }),
        "Boas ideias merecem uma base que evolui."
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "th-team-grid", children: [{ name: "Marina Costa", role: "Produto e relacionamento", illustration: "contacts" }, { name: "Gabriel Dias", role: "Engenharia e operação", illustration: "data" }, { name: "Clara Menezes", role: "Design e conteúdo", illustration: "forms" }].map((o) => /* @__PURE__ */ a("button", { onClick: () => n(o.name), children: [
      /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e(g, { name: o.illustration, size: 160 }) }),
      /* @__PURE__ */ e("strong", { children: o.name }),
      /* @__PURE__ */ e("span", { children: o.role }),
      /* @__PURE__ */ e("small", { children: "Personagem demonstrativo " })
    ] }, o.name)) }),
    /* @__PURE__ */ e(C, { open: !!i, onOpenChange: (o) => !o && n(null), title: i ?? "Equipe", children: /* @__PURE__ */ e("p", { children: "Este perfil fictício apresenta o padrão de detalhes de uma pessoa da equipe. Na aplicação real, aqui entram a biografia, as áreas de atuação e os canais fornecidos pela empresa." }) })
  ] });
}
function se({ channels: i = [{ label: "Relacionamento", value: "conversa@exemplo.test" }, { label: "Horário de atendimento", value: "Segunda a sexta, das 9h às 18h" }], location: n = "Endereço fornecido pela sua empresa" }) {
  const [r, o] = m(!1);
  return /* @__PURE__ */ a("section", { className: "th-contact-section", children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "A CONVERSA COMEÇA AQUI" }),
      /* @__PURE__ */ a("h2", { children: [
        "Conte para nós",
        /* @__PURE__ */ e("br", {}),
        "o que está imaginando."
      ] }),
      /* @__PURE__ */ e("p", { children: "Um espaço para entender a necessidade e encontrar o próximo passo." }),
      /* @__PURE__ */ e("dl", { children: i.map((t) => /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("dt", { children: t.label }),
        /* @__PURE__ */ e("dd", { children: t.value })
      ] }, t.label)) }),
      /* @__PURE__ */ a("div", { className: "th-contact-location", children: [
        /* @__PURE__ */ e(d, { name: "map-pin" }),
        /* @__PURE__ */ a("span", { children: [
          n,
          /* @__PURE__ */ e("small", { children: "Localização demonstrativa" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("form", { onSubmit: (t) => {
      t.preventDefault(), o(!0);
    }, children: [
      /* @__PURE__ */ e(f, { label: "Seu nome", name: "name", required: !0, placeholder: "Marina Costa" }),
      /* @__PURE__ */ e(f, { label: "Email", name: "email", type: "email", required: !0, placeholder: "marina@exemplo.test" }),
      /* @__PURE__ */ e(U, { label: "O que você tem em mente?", name: "message", required: !0, minLength: 10, placeholder: "Conte um pouco sobre sua ideia.", rows: 5 }),
      /* @__PURE__ */ a(p, { type: "submit", children: [
        r ? "Mensagem validada" : "Vamos conversar",
        r && /* @__PURE__ */ e(d, { name: "check", size: 17 })
      ] }),
      /* @__PURE__ */ e("small", { role: "status", children: r ? "Mensagem validada localmente. Nenhum envio foi realizado." : "Formulário demonstrativo. Use dados fictícios." })
    ] })
  ] });
}
function le({ variant: i = "extended" }) {
  const [n, r] = m(null), o = [{ title: "Produto", links: [{ label: "Campanhas", route: "T10" }, { label: "Contatos", route: "T13" }, { label: "Automações", route: "T18" }, { label: "Atendimento", route: "T17" }] }, { title: "Para explorar", links: [{ label: "Preços", route: "T03" }, { label: "Integrações", route: "T04" }, { label: "Conteúdo", route: "T05" }, { label: "Desenvolvedores", route: "T24" }] }, { title: "Seu espaço", links: [{ label: "Entrar", route: "T07" }, { label: "Começar", route: "T08" }, { label: "Visão geral", route: "T09" }, { label: "Configurações", route: "T22" }] }];
  return /* @__PURE__ */ a("footer", { className: `th-marketing-footer th-footer-${i}`, children: [
    /* @__PURE__ */ a("div", { className: "th-footer-main", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(T, {}),
        /* @__PURE__ */ a("p", { children: [
          "Uma base consistente.",
          /* @__PURE__ */ e("br", {}),
          "Infinitas próximas ideias."
        ] }),
        /* @__PURE__ */ e("small", { children: "Modelo de site com conteúdo fictício." })
      ] }),
      i === "extended" && o.map((t) => /* @__PURE__ */ a("nav", { "aria-label": t.title, children: [
        /* @__PURE__ */ e("b", { children: t.title }),
        t.links.map((c) => /* @__PURE__ */ e("button", { onClick: () => u(c.route), children: c.label }, c.label))
      ] }, t.title))
    ] }),
    /* @__PURE__ */ a("div", { className: "th-footer-bottom", children: [
      /* @__PURE__ */ a("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Thamiel UI Lite."
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("button", { onClick: () => r("Privacidade"), children: "Privacidade" }),
        /* @__PURE__ */ e("button", { onClick: () => r("Termos de uso"), children: "Termos de uso" }),
        /* @__PURE__ */ e("button", { onClick: () => r("Preferências de cookies"), children: "Cookies" })
      ] }),
      /* @__PURE__ */ e("span", { children: "Feito para o próximo projeto. " })
    ] }),
    /* @__PURE__ */ e(C, { open: !!n, onOpenChange: (t) => !t && r(null), title: n ?? "", children: n === "Preferências de cookies" ? /* @__PURE__ */ e(I, { compact: !0 }) : /* @__PURE__ */ a(x, { children: [
      /* @__PURE__ */ e(y, { children: "Documento ilustrativo. Não substitui os termos ou a política do seu produto." }),
      /* @__PURE__ */ e("p", { children: "Na aplicação real, esta área apresenta o documento fornecido pela empresa responsável. A demonstração armazena somente preferências e dados fictícios no navegador." })
    ] }) })
  ] });
}
function I({ compact: i = !1 }) {
  const [n, r] = D("th-demo-cookie-preferences", { analytics: !1, personalization: !1, marketing: !1, saved: !1 }), [o, t] = m(i), c = () => {
    r({ ...n, saved: !0 }), t(!1);
  }, h = /* @__PURE__ */ a("div", { className: "th-cookie-options", children: [
    /* @__PURE__ */ e(y, { children: "Painel demonstrativo. Não instala rastreadores ou cookies de terceiros." }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: "Essenciais" }),
        /* @__PURE__ */ e("small", { children: "Preferências locais necessárias para a demonstração." })
      ] }),
      /* @__PURE__ */ e("input", { type: "checkbox", checked: !0, disabled: !0, "aria-label": "Cookies essenciais, sempre ativos" })
    ] }),
    [{ key: "analytics", title: "Análise de uso", text: "Ajuda a entender como as páginas são utilizadas." }, { key: "personalization", title: "Personalização", text: "Lembra preferências para uma experiência consistente." }, { key: "marketing", title: "Comunicação", text: "Preferências relacionadas à comunicação do produto." }].map((s) => /* @__PURE__ */ a("label", { children: [
      /* @__PURE__ */ a("span", { children: [
        /* @__PURE__ */ e("strong", { children: s.title }),
        /* @__PURE__ */ e("small", { children: s.text })
      ] }),
      /* @__PURE__ */ e("input", { type: "checkbox", checked: n[s.key], onChange: (v) => r({ ...n, [s.key]: v.target.checked, saved: !1 }) })
    ] }, s.key)),
    /* @__PURE__ */ e(p, { onClick: c, children: "Salvar preferências" }),
    n.saved && /* @__PURE__ */ e("p", { role: "status", children: "Preferências salvas neste navegador." })
  ] });
  return i ? h : /* @__PURE__ */ a("div", { className: "th-cookie-banner", children: [
    /* @__PURE__ */ e(d, { name: "cookie", size: 28 }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("h3", { children: "Sua experiência, suas escolhas." }),
      /* @__PURE__ */ e("p", { children: "Você pode escolher quais preferências demonstrativas deseja manter." }),
      n.saved && /* @__PURE__ */ e("small", { children: "Preferências salvas localmente." })
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e(p, { variant: "secondary", onClick: () => t(!0), children: "Personalizar" }),
      /* @__PURE__ */ e(p, { onClick: () => r({ analytics: !1, personalization: !1, marketing: !1, saved: !0 }), children: "Somente essenciais" })
    ] }),
    /* @__PURE__ */ e(C, { open: o, onOpenChange: t, title: "Suas preferências", children: h })
  ] });
}
function ue({ id: i }) {
  const [n, r] = m({}), o = {
    M01: [{ value: "mega", label: "Mega menu" }, { value: "simple", label: "Navegação simples" }],
    M02: [{ value: "product", label: "Produto" }, { value: "editorial", label: "Editorial" }, { value: "image", label: "Imagem" }, { value: "video", label: "Vídeo" }, { value: "form", label: "Formulário" }],
    M03: [{ value: "strip", label: "Faixa" }, { value: "grid", label: "Grade" }],
    M04: [{ value: "grid", label: "Grade" }, { value: "editorial", label: "Editorial" }],
    M05: [{ value: "standard", label: "Imagem à esquerda" }, { value: "reverse", label: "Imagem à direita" }],
    M12: [{ value: "quote", label: "Citação" }, { value: "video", label: "Com vídeo" }],
    M16: [{ value: "illustrated", label: "Ilustrada" }, { value: "simple", label: "Simples" }],
    M17: [{ value: "full", label: "Completa" }, { value: "compact", label: "Compacta" }],
    M18: [{ value: "editorial", label: "Editorial" }, { value: "compact", label: "Compacta" }],
    M19: [{ value: "full", label: "Com categorias" }, { value: "compact", label: "Compacta" }],
    M24: [{ value: "extended", label: "Completo" }, { value: "simple", label: "Simples" }],
    M25: [{ value: "banner", label: "Banner" }, { value: "preferences", label: "Preferências" }]
  }, t = n[i] ?? o[i]?.[0]?.value, c = {
    M01: /* @__PURE__ */ e($, { variant: t }),
    M02: /* @__PURE__ */ e(O, { variant: t, videoSrc: t === "video" ? "/demo-video.webm" : void 0 }),
    M03: /* @__PURE__ */ e(j, { variant: t }),
    M04: /* @__PURE__ */ e(L, { variant: t }),
    M05: /* @__PURE__ */ e(F, { reverse: t === "reverse" }),
    M06: /* @__PURE__ */ e(B, {}),
    M07: /* @__PURE__ */ e(H, {}),
    M08: /* @__PURE__ */ e(Q, {}),
    M09: /* @__PURE__ */ e(G, {}),
    M10: /* @__PURE__ */ e(Z, {}),
    M11: /* @__PURE__ */ e(X, {}),
    M12: /* @__PURE__ */ e(W, { videoSrc: t === "video" ? "/demo-video.webm" : void 0 }),
    M13: /* @__PURE__ */ e(Y, {}),
    M14: /* @__PURE__ */ e(K, {}),
    M15: /* @__PURE__ */ e(ee, {}),
    M16: /* @__PURE__ */ e(ae, { variant: t }),
    M17: /* @__PURE__ */ e(P, { compact: t === "compact" }),
    M18: /* @__PURE__ */ e(ie, { variant: t }),
    M19: /* @__PURE__ */ e(ne, { compact: t === "compact" }),
    M20: /* @__PURE__ */ e(oe, {}),
    M21: /* @__PURE__ */ e(re, {}),
    M22: /* @__PURE__ */ e(te, {}),
    M23: /* @__PURE__ */ e(se, {}),
    M24: /* @__PURE__ */ e(le, { variant: t }),
    M25: /* @__PURE__ */ e(I, { compact: t === "preferences" })
  };
  return /* @__PURE__ */ a("div", { className: "th-marketing-scope", children: [
    o[i] && /* @__PURE__ */ a("div", { className: "th-block-variants", role: "group", "aria-label": "Variação do bloco", children: [
      /* @__PURE__ */ e("span", { children: "Variações" }),
      o[i].map((l) => /* @__PURE__ */ e("button", { "aria-pressed": t === l.value, className: t === l.value ? "th-selected" : "", onClick: () => r({ ...n, [i]: l.value }), children: l.label }, l.value))
    ] }),
    c[i] ?? /* @__PURE__ */ e(O, {})
  ] });
}
export {
  re as AnnouncementBar,
  ne as ArticleGrid,
  L as Benefits,
  j as BrandStrip,
  ae as CallToAction,
  Y as CaseStudies,
  te as CompanyTeam,
  B as Comparison,
  se as ContactSection,
  I as CookiePreferences,
  oe as EditorialArticle,
  ee as FAQ,
  F as FeatureSection,
  O as Hero,
  H as HowItWorks,
  K as IntegrationCatalog,
  P as LeadForm,
  ue as MarketingDemo,
  le as MarketingFooter,
  $ as MarketingHeader,
  b as MarketingSection,
  ie as Newsletter,
  X as PlanComparison,
  Z as Pricing,
  M as ProductScene,
  G as ProductShowcase,
  Q as Results,
  W as Testimonial,
  z as demoArticles,
  q as demoPlans,
  _ as faqItems,
  J as integrationItems
};
