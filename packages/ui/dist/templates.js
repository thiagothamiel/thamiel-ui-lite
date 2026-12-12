"use client";
import { jsx as e, jsxs as a, Fragment as r } from "react/jsx-runtime";
import { useState as g } from "react";
import { Icon as n, Badge as s, Button as p, Tabs as A } from "./core.js";
import { CodeBlock as d } from "./advanced.js";
import { Illustration as v } from "./illustrations.js";
import { AppShell as N, PageHeader as m, DemoNotice as u, navigateTemplate as c } from "./layouts.js";
import { EditorialArticle as y, Newsletter as P, ArticleGrid as f, demoArticles as I, Hero as E, BrandStrip as x, CompanyTeam as S, CaseStudies as k, ContactSection as w, CallToAction as h, AnnouncementBar as q, MarketingHeader as z, MarketingFooter as D, Pricing as R, PlanComparison as U, FAQ as O, Benefits as M, FeatureSection as T, Results as L, Testimonial as B, IntegrationCatalog as F, HowItWorks as V } from "./marketing.js";
import { Dashboard as C, ApiPlayground as j, ReportsPanel as H, ProcessingQueue as _, AuditLog as Q, IntegrationsPanel as J, CredentialsPanel as W, WebhooksPanel as G, OnboardingFlow as K, AuthFlow as X, TeamAccess as Z, SettingsPanel as $, BillingPanel as Y, AutomationPattern as ee, Inbox as ae, ContentLibrary as oe, FormBuilder as te, ContactDetail as ie, ContactList as ne, CampaignEditor as re, CampaignList as se, CampaignStart as ce } from "./patterns.js";
function l({ children: o, announcement: t = !1 }) {
  return /* @__PURE__ */ a("div", { className: "th-marketing-page", children: [
    t && /* @__PURE__ */ e(q, {}),
    /* @__PURE__ */ e(z, {}),
    o,
    /* @__PURE__ */ e(D, {})
  ] });
}
function le() {
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ e(E, { variant: "editorial", title: /* @__PURE__ */ a(r, { children: [
      "Uma base sólida.",
      /* @__PURE__ */ e("br", {}),
      "Muitas próximas",
      /* @__PURE__ */ e("br", {}),
      /* @__PURE__ */ e("em", { children: "possibilidades." })
    ] }), description: "Somos o Estúdio Aurora, uma empresa fictícia com uma ideia simples: aproximar pessoas, informação e boas decisões.", primary: { label: "Conheça nossa ideia", onClick: () => c("T02") }, secondary: { label: "Explore o produto", onClick: () => c("T09") } }),
    /* @__PURE__ */ e(x, {}),
    /* @__PURE__ */ e(S, {}),
    /* @__PURE__ */ e(k, {}),
    /* @__PURE__ */ e(w, {}),
    /* @__PURE__ */ e(h, { title: "Vamos construir o próximo capítulo?" })
  ] });
}
function de() {
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ e(E, {}),
    /* @__PURE__ */ e(x, {}),
    /* @__PURE__ */ e(M, {}),
    /* @__PURE__ */ e(T, {}),
    /* @__PURE__ */ e(T, { reverse: !0, variant: "automation", eyebrow: "AUTOMAÇÃO COM PROPÓSITO", title: "O próximo passo, sem perder o toque pessoal.", description: "Desenhe uma sequência que faz sentido para o seu público. Sua equipe ganha clareza, e cada conversa segue com contexto." }),
    /* @__PURE__ */ e(L, {}),
    /* @__PURE__ */ e(B, {}),
    /* @__PURE__ */ e(O, {}),
    /* @__PURE__ */ e(h, {})
  ] });
}
function me() {
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ e(R, {}),
    /* @__PURE__ */ e(U, {}),
    /* @__PURE__ */ e(O, { items: [{ question: "Os valores desta página são reais?", answer: "Não. Os preços e limites são fictícios e servem para demonstrar os componentes de planos, comparação e escolha." }, { question: "Posso começar com uma estrutura menor?", answer: "Sim. A aplicação pode apresentar os planos que fizerem sentido para o seu modelo de negócio, preservando a mesma base visual." }, { question: "O que acontece quando escolho um plano?", answer: "Você abre uma confirmação demonstrativa. Nenhuma contratação, cobrança ou alteração de assinatura real é realizada." }] }),
    /* @__PURE__ */ e(h, { title: "Um plano é só o começo. A história é sua.", variant: "simple" })
  ] });
}
function pe() {
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ a("div", { className: "th-public-page-intro", children: [
      /* @__PURE__ */ e(s, { tone: "brand", children: "CONEXÕES QUE FAZEM SENTIDO" }),
      /* @__PURE__ */ a("h1", { children: [
        "Seu trabalho já tem",
        /* @__PURE__ */ e("br", {}),
        "um ecossistema."
      ] }),
      /* @__PURE__ */ e("p", { children: "Uma base aberta para aproximar as ferramentas que acompanham a sua rotina." }),
      /* @__PURE__ */ e(v, { name: "integrations", size: 200 })
    ] }),
    /* @__PURE__ */ e(F, {}),
    /* @__PURE__ */ e(V, { items: [{ title: "Encontre o contexto", description: "Identifique quais informações precisam caminhar juntas.", illustration: "data" }, { title: "Prepare a integração", description: "Configure os dados e a direção da comunicação.", illustration: "integrations" }, { title: "Acompanhe com clareza", description: "Observe os eventos e saiba o que aconteceu.", illustration: "reports" }] }),
    /* @__PURE__ */ e(h, { title: "Sua próxima conexão está por aqui.", action: { label: "Abrir configuração demo", onClick: () => c("T19") } })
  ] });
}
function ue() {
  const o = I[0], t = () => {
    try {
      localStorage.setItem("th-demo-article", o.id);
    } catch {
    }
    c("T06");
  };
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ a("header", { className: "th-editorial-home-heading", children: [
      /* @__PURE__ */ e("p", { className: "th-eyebrow", children: "UM ESPAÇO PARA BOAS IDEIAS" }),
      /* @__PURE__ */ a("h1", { children: [
        "Pensar melhor.",
        /* @__PURE__ */ e("br", {}),
        /* @__PURE__ */ e("em", { children: "Fazer com mais clareza." })
      ] }),
      /* @__PURE__ */ e("p", { children: "Conversas sobre relacionamento, operação e o cuidado de construir." })
    ] }),
    /* @__PURE__ */ a("section", { className: "th-editorial-feature", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("span", { className: "th-eyebrow", children: "LEITURA EM DESTAQUE" }),
        /* @__PURE__ */ e(s, { tone: "brand", children: "Relacionamento" }),
        /* @__PURE__ */ e("h2", { children: o.title }),
        /* @__PURE__ */ e("p", { children: o.excerpt }),
        /* @__PURE__ */ e("button", { className: "th-text-action", onClick: t, children: "Ler artigo" }),
        /* @__PURE__ */ a("small", { children: [
          "Conteúdo demonstrativo • ",
          o.time
        ] })
      ] }),
      /* @__PURE__ */ a("button", { "aria-label": `Ler ${o.title}`, onClick: t, children: [
        /* @__PURE__ */ e(v, { name: "contacts", size: 300 }),
        /* @__PURE__ */ a("span", { children: [
          "Contexto que",
          /* @__PURE__ */ e("br", {}),
          "aproxima."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e(f, {}),
    /* @__PURE__ */ e(P, {})
  ] });
}
function he() {
  return /* @__PURE__ */ a(l, { children: [
    /* @__PURE__ */ e(y, {}),
    /* @__PURE__ */ e(P, { variant: "compact" }),
    /* @__PURE__ */ e(f, { compact: !0 })
  ] });
}
function ge() {
  const [o, t] = g("catalog");
  return /* @__PURE__ */ a(r, { children: [
    /* @__PURE__ */ e(m, { title: "Tudo conversa por aqui.", description: "Integrações, credenciais e eventos para conectar o seu produto." }),
    /* @__PURE__ */ e(A, { value: o, onValueChange: t, items: [{ value: "catalog", label: "Integrações", icon: /* @__PURE__ */ e(n, { name: "plug", size: 16 }) }, { value: "keys", label: "Chaves de API", icon: /* @__PURE__ */ e(n, { name: "lock", size: 16 }) }, { value: "webhooks", label: "Webhooks", icon: /* @__PURE__ */ e(n, { name: "workflow", size: 16 }) }] }),
    /* @__PURE__ */ e("div", { className: "th-template-tab-content", children: o === "catalog" ? /* @__PURE__ */ e(J, {}) : o === "keys" ? /* @__PURE__ */ e(W, {}) : /* @__PURE__ */ e(G, {}) })
  ] });
}
function ve() {
  const [o, t] = g("reports");
  return /* @__PURE__ */ a(r, { children: [
    /* @__PURE__ */ e(A, { value: o, onValueChange: t, items: [{ value: "reports", label: "Relatórios", icon: /* @__PURE__ */ e(n, { name: "chart-no-axes-combined", size: 16 }) }, { value: "queue", label: "Processamento", icon: /* @__PURE__ */ e(n, { name: "activity", size: 16 }) }, { value: "audit", label: "Atividades", icon: /* @__PURE__ */ e(n, { name: "clock", size: 16 }) }] }),
    /* @__PURE__ */ e("div", { className: "th-template-tab-content", children: o === "reports" ? /* @__PURE__ */ e(H, {}) : o === "queue" ? /* @__PURE__ */ e(_, {}) : /* @__PURE__ */ e(Q, {}) })
  ] });
}
function be() {
  const [o, t] = g("start");
  return /* @__PURE__ */ a("div", { className: "th-developer-portal", children: [
    /* @__PURE__ */ a("nav", { "aria-label": "Documentação técnica", children: [
      /* @__PURE__ */ e("span", { className: "th-eyebrow", children: "PARA CONSTRUIR JUNTO" }),
      [{ id: "start", title: "Primeiros passos", icon: "book-open" }, { id: "auth", title: "Autenticação", icon: "lock" }, { id: "contacts", title: "Contatos", icon: "contact" }, { id: "events", title: "Eventos e webhooks", icon: "workflow" }, { id: "playground", title: "Playground", icon: "code" }].map((i) => /* @__PURE__ */ a("button", { onClick: () => t(i.id), className: o === i.id ? "th-active" : "", children: [
        /* @__PURE__ */ e(n, { name: i.icon, size: 17 }),
        i.title
      ] }, i.id)),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(s, { children: "API fictícia v1" }),
        /* @__PURE__ */ a("small", { children: [
          "Contratos ilustrativos.",
          /* @__PURE__ */ e("br", {}),
          "Nenhum serviço público ativo."
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { children: o === "playground" ? /* @__PURE__ */ e(j, {}) : o === "auth" ? /* @__PURE__ */ a(r, { children: [
      /* @__PURE__ */ e(m, { eyebrow: "CONCEITOS DA API", title: "Uma identidade para cada integração.", description: "Exemplo de documentação para a autenticação de um produto consumidor." }),
      /* @__PURE__ */ e(u, { children: "Os tokens abaixo são fictícios e não concedem acesso a sistemas." }),
      /* @__PURE__ */ a("div", { className: "th-doc-prose", children: [
        /* @__PURE__ */ e("p", { children: "Neste contrato ilustrativo, cada integração recebe uma chave para identificar suas requisições. A implementação real deve validar a credencial e as permissões no servidor." }),
        /* @__PURE__ */ e("h2", { children: "Cabeçalho de exemplo" }),
        /* @__PURE__ */ e(d, { code: "Authorization: Bearer DEMO_TOKEN_FICTICIO", language: "http" }),
        /* @__PURE__ */ e("h2", { children: "Erros de autenticação" }),
        /* @__PURE__ */ e("table", { children: /* @__PURE__ */ a("tbody", { children: [
          /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: "401" }),
            /* @__PURE__ */ e("td", { children: "Credencial ausente ou inválida." })
          ] }),
          /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: "403" }),
            /* @__PURE__ */ e("td", { children: "Credencial sem permissão para a ação." })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ e(p, { variant: "secondary", onClick: () => c("T19"), children: "Ver gestão de chaves demo" })
    ] }) : o === "contacts" ? /* @__PURE__ */ a(r, { children: [
      /* @__PURE__ */ e(m, { eyebrow: "RECURSOS", title: "Contatos", description: "Um contrato ilustrativo para organizar pessoas e relacionamentos." }),
      /* @__PURE__ */ e(u, { children: "Endpoints demonstrativos, sem serviço real disponível." }),
      /* @__PURE__ */ a("div", { className: "th-endpoint-doc", children: [
        /* @__PURE__ */ e(s, { tone: "brand", children: "GET" }),
        /* @__PURE__ */ e("code", { children: "/v1/contacts" }),
        /* @__PURE__ */ e("p", { children: "Lista os registros de exemplo, com parâmetros de limite e pesquisa." })
      ] }),
      /* @__PURE__ */ e(d, { title: "Resposta de exemplo", language: "json", code: JSON.stringify({ data: [{ id: "ct1", name: "Marina Costa", email: "marina@exemplo.test" }], meta: { total: 1, demo: !0 } }, null, 2) }),
      /* @__PURE__ */ a("div", { className: "th-endpoint-doc", children: [
        /* @__PURE__ */ e(s, { tone: "success", children: "POST" }),
        /* @__PURE__ */ e("code", { children: "/v1/contacts" }),
        /* @__PURE__ */ e("p", { children: "Valida a estrutura de um novo contato no playground demonstrativo." })
      ] }),
      /* @__PURE__ */ e(d, { title: "Corpo de exemplo", language: "json", code: `{
  "name": "Marina Costa",
  "email": "marina@exemplo.test"
}` }),
      /* @__PURE__ */ a(p, { onClick: () => t("playground"), children: [
        "Experimentar no playground",
        /* @__PURE__ */ e(n, { name: "play", size: 16 })
      ] })
    ] }) : o === "events" ? /* @__PURE__ */ a(r, { children: [
      /* @__PURE__ */ e(m, { eyebrow: "COMUNICAÇÃO ENTRE SERVIÇOS", title: "O contexto continua nos eventos.", description: "Estruturas de exemplo para documentar notificações de uma aplicação." }),
      /* @__PURE__ */ e(u, { children: "Payloads e entregas fictícios. A validação e assinatura reais são implementadas no produto." }),
      /* @__PURE__ */ a("div", { className: "th-doc-prose", children: [
        /* @__PURE__ */ e("h2", { children: "Eventos disponíveis no exemplo" }),
        /* @__PURE__ */ e("table", { children: /* @__PURE__ */ a("tbody", { children: [
          /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: /* @__PURE__ */ e("code", { children: "contact.created" }) }),
            /* @__PURE__ */ e("td", { children: "Um contato foi criado." })
          ] }),
          /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: /* @__PURE__ */ e("code", { children: "contact.updated" }) }),
            /* @__PURE__ */ e("td", { children: "Os dados de um contato mudaram." })
          ] }),
          /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: /* @__PURE__ */ e("code", { children: "campaign.completed" }) }),
            /* @__PURE__ */ e("td", { children: "Uma campanha de exemplo foi concluída." })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ e(d, { language: "json", title: "Envelope de evento", code: JSON.stringify({ id: "evt_demo", type: "contact.updated", timestamp: "2026-12-12T13:42:00Z", demo: !0, data: { id: "ct1", status: "active" } }, null, 2) }),
      /* @__PURE__ */ e(p, { variant: "secondary", onClick: () => c("T19"), children: "Ver entregas demonstrativas" })
    ] }) : /* @__PURE__ */ a(r, { children: [
      /* @__PURE__ */ e(m, { eyebrow: "DOCUMENTAÇÃO PARA DESENVOLVEDORES", title: "Uma boa base para conectar suas ideias.", description: "Explore contratos, exemplos e respostas em um ambiente feito para experimentar." }),
      /* @__PURE__ */ e(u, { children: "Portal ilustrativo. Os endpoints não representam uma API pública real." }),
      /* @__PURE__ */ a("div", { className: "th-developer-hero", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e(s, { tone: "brand", children: "EXPLORE SEM COMPLICAR" }),
          /* @__PURE__ */ a("h2", { children: [
            "Da primeira chamada",
            /* @__PURE__ */ e("br", {}),
            "ao próximo produto."
          ] }),
          /* @__PURE__ */ e("p", { children: "Entenda a estrutura de uma integração com exemplos pequenos, claros e fáceis de adaptar." }),
          /* @__PURE__ */ a(p, { onClick: () => t("playground"), children: [
            "Abrir playground",
            /* @__PURE__ */ e(n, { name: "play", size: 16 })
          ] })
        ] }),
        /* @__PURE__ */ e(v, { name: "integrations", size: 180 })
      ] }),
      /* @__PURE__ */ e("div", { className: "th-doc-start-grid", children: [{ id: "auth", icon: "lock", title: "Prepare o acesso", text: "Entenda o papel das credenciais no contrato de exemplo." }, { id: "contacts", icon: "contact", title: "Conheça os recursos", text: "Explore dados, parâmetros e estruturas de resposta." }, { id: "events", icon: "workflow", title: "Acompanhe os eventos", text: "Veja como documentar a comunicação entre serviços." }].map((i) => /* @__PURE__ */ a("button", { onClick: () => t(i.id), children: [
        /* @__PURE__ */ e(n, { name: i.icon, size: 24 }),
        /* @__PURE__ */ e("h3", { children: i.title }),
        /* @__PURE__ */ e("p", { children: i.text })
      ] }, i.id)) }),
      /* @__PURE__ */ e(d, { title: "Seu primeiro exemplo", language: "bash", code: `curl 'https://api.exemplo.test/v1/contacts?limit=10' \\
  -H 'Authorization: Bearer DEMO_TOKEN_FICTICIO'` })
    ] }) })
  ] });
}
const Te = { T01: "Home institucional", T02: "Landing page de produto", T03: "Preços", T04: "Integrações públicas", T05: "Portal editorial", T06: "Artigo", T07: "Acesso à conta", T08: "Onboarding", T09: "Dashboard", T10: "Campanhas", T11: "Todas as campanhas", T12: "Criar campanha", T13: "Contatos", T14: "Detalhe de contato", T15: "Formulários", T16: "Biblioteca", T17: "Conversas", T18: "Automações", T19: "Integrações", T20: "Relatórios e operação", T21: "Plano e consumo", T22: "Configurações", T23: "Equipe", T24: "Desenvolvedores" };
function ye({ id: o }) {
  const t = { T01: /* @__PURE__ */ e(le, {}), T02: /* @__PURE__ */ e(de, {}), T03: /* @__PURE__ */ e(me, {}), T04: /* @__PURE__ */ e(pe, {}), T05: /* @__PURE__ */ e(ue, {}), T06: /* @__PURE__ */ e(he, {}), T07: /* @__PURE__ */ e(X, {}), T08: /* @__PURE__ */ e(K, {}) }, b = { T09: /* @__PURE__ */ e(C, {}), T10: /* @__PURE__ */ e(ce, {}), T11: /* @__PURE__ */ e(se, {}), T12: /* @__PURE__ */ e(re, {}), T13: /* @__PURE__ */ e(ne, {}), T14: /* @__PURE__ */ e(ie, {}), T15: /* @__PURE__ */ e(te, {}), T16: /* @__PURE__ */ e(oe, {}), T17: /* @__PURE__ */ e(ae, {}), T18: /* @__PURE__ */ e(ee, {}), T19: /* @__PURE__ */ e(ge, {}), T20: /* @__PURE__ */ e(ve, {}), T21: /* @__PURE__ */ e(Y, {}), T22: /* @__PURE__ */ e($, {}), T23: /* @__PURE__ */ e(Z, {}), T24: /* @__PURE__ */ e(be, {}) };
  return /* @__PURE__ */ e("div", { className: `th-template-scope th-template-${o.toLowerCase()}`, children: t[o] ?? /* @__PURE__ */ e(N, { active: o, title: Te[o] ?? "Visão geral", children: b[o] ?? /* @__PURE__ */ e(C, {}) }) }, o);
}
export {
  he as ArticlePage,
  be as DeveloperPortal,
  ue as EditorialPortal,
  le as InstitutionalHome,
  l as MarketingPage,
  ve as OperationsPage,
  me as PricingPage,
  de as ProductLanding,
  pe as PublicIntegrationsPage,
  ge as TechnicalIntegrationsPage,
  ye as TemplateDemo,
  Te as templateNames
};
