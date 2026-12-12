"use client";
import { jsx as e, jsxs as a, Fragment as L } from "react/jsx-runtime";
import { useState as p, useId as Ee, useEffect as ee } from "react";
import { EmptyState as q, Button as t, Icon as s, Card as g, GuidedTour as De, Alert as y, Skeleton as E, Spinner as U, Progress as H, Drawer as ue, Checkbox as D, Avatar as P, TextField as v, Badge as b, Dialog as ae, Popover as he, Select as R, Typography as h, Tooltip as _, Toast as Pe, InlineEdit as Ve, Rating as pe, ColorPicker as ve, OTPInput as be, FileUpload as Me, TagInput as ge, TimePicker as oe, DatePicker as ie, Slider as ne, Switch as G, RadioGroup as Ce, Combobox as J, NumberInput as te, TextArea as Q, Form as Oe, TreeView as Te, Stepper as fe, CommandPalette as Ie, Menu as re, Pagination as ke, SegmentedControl as Be, Tabs as qe, Breadcrumb as ye, Divider as K, AvatarGroup as Re, Link as le, ButtonGroup as Fe, TransferList as $e, Accordion as je } from "./core.js";
import { Folder as W, Mail as Le, FileText as Ue, Users as He, Check as _e } from "lucide-react";
import { Illustration as Ge } from "./illustrations.js";
import { MarkdownEditor as Je, FileExplorer as Qe, ResizablePanels as Ke, List as ze, WorkflowCanvas as We, DiffViewer as Ye, RichTextEditor as Xe, PDFViewer as Ze, AudioPlayer as ea, VideoPlayer as aa, Carousel as oa, Image as xe, CodeBlock as ia, JSONViewer as na, Kanban as ta, Calendar as ra, Metric as se, Timeline as la, DescriptionList as sa, AdvancedButton as Se, CodeEditor as ca, evaluateFilter as da, FilterBuilder as ma, DataTable as Ae, Chart as ua } from "./advanced.js";
import { MarketingDemo as Da } from "./marketing.js";
import { PatternDemo as Va } from "./patterns.js";
import { TemplateDemo as Oa } from "./templates.js";
const z = [
  { value: "ana", label: "Ana Oliveira" },
  { value: "bruno", label: "Bruno Costa" },
  { value: "carla", label: "Carla Martins" },
  { value: "daniel", label: "Daniel Lima" },
  { value: "elisa", label: "Elisa Rocha" },
  { value: "felipe", label: "Felipe Souza" }
];
function u({ label: c, children: d }) {
  return /* @__PURE__ */ a("div", { children: [
    /* @__PURE__ */ e("p", { className: "th-demo-label", children: c }),
    d
  ] });
}
function m({ children: c }) {
  return /* @__PURE__ */ e("div", { className: "th-demo-output", "aria-live": "polite", children: c });
}
function r({ children: c }) {
  return /* @__PURE__ */ e("div", { className: "th-demo", children: c });
}
function Sa({ id: c }) {
  const [d, l] = p(!1), [C, x] = p(!1), [A, V] = p("Campanha de boas-vindas"), [w, I] = p(64), [N, M] = p("email"), [f, O] = p(!0), [n, i] = p(""), [$, j] = p(!1), [ce, de] = p(["ana", "carla"]), [S, B] = p(1), [X, me] = p(10), T = Ee().replaceAll(":", "").replaceAll("«", "").replaceAll("»", "");
  switch (ee(() => {
    l(!1), x(!1), i(""), j(!1), I(64), M("email"), V("Campanha de boas-vindas"), O(!0), B(1), me(10), de(["ana", "carla"]);
  }, [c]), ee(() => {
    if (!$) return;
    const o = window.setTimeout(() => {
      j(!1), i("Ação concluída na demonstração local.");
    }, 1e3);
    return () => window.clearTimeout(o);
  }, [$]), ee(() => {
    if (c !== "C14") return;
    const o = (k) => {
      (k.ctrlKey || k.metaKey) && k.key.toLowerCase() === "k" && (k.preventDefault(), l((Z) => !Z));
    };
    return document.addEventListener("keydown", o), () => document.removeEventListener("keydown", o);
  }, [c]), c) {
    case "C01":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Títulos com personalidade", children: /* @__PURE__ */ a(h, { as: "h2", variant: "display", children: [
          "Boas ideias.",
          /* @__PURE__ */ e("br", {}),
          "Grandes conversas."
        ] }) }),
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(u, { label: "Interface", children: /* @__PURE__ */ a("div", { className: "th-stack", children: [
            /* @__PURE__ */ e(h, { as: "h3", variant: "h2", children: "Sua operação, em um lugar." }),
            /* @__PURE__ */ e(h, { variant: "body", children: "Organize contatos, acompanhe resultados e encontre a próxima oportunidade com clareza." }),
            /* @__PURE__ */ e(h, { variant: "caption", children: "Atualizado há poucos instantes" })
          ] }) }),
          /* @__PURE__ */ e(u, { label: "Dados e apoio", children: /* @__PURE__ */ a("div", { className: "th-stack", children: [
            /* @__PURE__ */ e(h, { as: "span", variant: "h1", children: "24.680" }),
            /* @__PURE__ */ e(h, { as: "label", variant: "label", children: "Contatos ativos" }),
            /* @__PURE__ */ e(h, { as: "code", variant: "code", children: "contact.created" })
          ] }) })
        ] })
      ] });
    case "C02":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e("div", { className: "th-demo-icons", children: ["home", "mail", "users", "message", "calendar", "folder", "settings", "search", "filter", "download", "upload", "shield", "code", "zap", "heart", "star", "globe", "bell", "lock", "pencil", "trash", "link", "grid", "list"].map((o) => /* @__PURE__ */ a("div", { className: "th-demo-icon-cell", children: [
          /* @__PURE__ */ e(s, { name: o, size: 24 }),
          /* @__PURE__ */ e("span", { children: o })
        ] }, o)) }),
        /* @__PURE__ */ e(u, { label: "Tamanhos e nome acessível", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          [16, 20, 24, 32].map((o) => /* @__PURE__ */ e(s, { name: "mail", size: o, label: `Mensagem, ${o} pixels` }, o)),
          /* @__PURE__ */ e(_, { content: "Notificações da sua conta", children: /* @__PURE__ */ e(t, { variant: "secondary", "aria-label": "Abrir notificações", icon: /* @__PURE__ */ e(s, { name: "bell" }), onClick: () => i("Você não tem notificações novas.") }) })
        ] }) }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C03":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Hierarquia de ações", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { onClick: () => i("Criação iniciada na demonstração."), icon: /* @__PURE__ */ e(s, { name: "plus", size: 17 }), children: "Criar campanha" }),
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => i("Rascunho salvo localmente."), children: "Salvar rascunho" }),
          /* @__PURE__ */ e(t, { variant: "ghost", onClick: () => i("Edição cancelada."), children: "Cancelar" }),
          /* @__PURE__ */ e(t, { variant: "danger", onClick: () => l(!0), icon: /* @__PURE__ */ e(s, { name: "trash", size: 16 }), children: "Excluir" })
        ] }) }),
        /* @__PURE__ */ e(u, { label: "Tamanhos e estados", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { size: "sm", onClick: () => i("Ação compacta selecionada."), children: "Compacto" }),
          /* @__PURE__ */ e(t, { size: "lg", onClick: () => j(!0), loading: $, children: "Experimentar ação" }),
          /* @__PURE__ */ e(t, { disabled: !0, children: "Indisponível" }),
          /* @__PURE__ */ e(t, { variant: "secondary", "aria-label": "Adicionar item", icon: /* @__PURE__ */ e(s, { name: "plus", size: 18 }), onClick: () => i("Novo item adicionado.") })
        ] }) }),
        /* @__PURE__ */ e(u, { label: "Ações divididas", children: /* @__PURE__ */ a(Fe, { children: [
          /* @__PURE__ */ e(t, { onClick: () => i("Exportação CSV demonstrativa selecionada."), children: "Exportar contatos" }),
          /* @__PURE__ */ e(re, { trigger: /* @__PURE__ */ e(t, { "aria-label": "Mais formatos", icon: /* @__PURE__ */ e(s, { name: "chevronDown", size: 16 }) }), items: [{ label: "CSV", onSelect: () => i("Formato CSV selecionado.") }, { label: "JSON", onSelect: () => i("Formato JSON selecionado.") }] })
        ] }) }),
        n && /* @__PURE__ */ e(m, { children: n }),
        /* @__PURE__ */ e(ae, { open: d, onOpenChange: l, title: "Excluir rascunho?", description: "Esta ação remove apenas o item desta demonstração.", footer: /* @__PURE__ */ a(L, { children: [
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => l(!1), children: "Cancelar" }),
          /* @__PURE__ */ e(t, { variant: "danger", onClick: () => {
            l(!1), i("Rascunho removido da demonstração.");
          }, children: "Excluir rascunho" })
        ] }) })
      ] });
    case "C04":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Destinos e contexto", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(le, { href: "#th-link-destination", children: "Ir para a seção de exemplo" }),
          /* @__PURE__ */ e(le, { href: "https://www.brevo.com/", external: !0, children: "Visitar referência visual" }),
          /* @__PURE__ */ e(le, { disabled: !0, children: "Conteúdo indisponível" })
        ] }) }),
        /* @__PURE__ */ a(g, { id: "th-link-destination", children: [
          /* @__PURE__ */ e(h, { as: "h3", variant: "h3", children: "Uma navegação com destino" }),
          /* @__PURE__ */ e(h, { variant: "small", children: "O link interno leva a esta seção. O link externo abre em outra aba e preserva a segurança da página de origem." })
        ] })
      ] });
    case "C05":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Estados semânticos", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(b, { tone: "success", dot: !0, children: "Ativa" }),
          /* @__PURE__ */ e(b, { tone: "warning", dot: !0, children: "Em revisão" }),
          /* @__PURE__ */ e(b, { tone: "danger", dot: !0, children: "Falha no envio" }),
          /* @__PURE__ */ e(b, { tone: "info", children: "Agendada" }),
          /* @__PURE__ */ e(b, { children: "Rascunho" })
        ] }) }),
        /* @__PURE__ */ e(u, { label: "Plano, recurso e contagem", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(b, { tone: "brand", children: "PRO" }),
          /* @__PURE__ */ e(b, { tone: "info", children: "Beta" }),
          /* @__PURE__ */ e(b, { children: "24" }),
          /* @__PURE__ */ e(b, { tone: "brand", children: "Clientes frequentes" })
        ] }) })
      ] });
    case "C06":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Iniciais, tamanhos e fallback", children: /* @__PURE__ */ a("div", { className: "th-demo-avatar-grid", children: [
          /* @__PURE__ */ e(P, { name: "Ana Oliveira", size: "sm" }),
          /* @__PURE__ */ e(P, { name: "Bruno Costa" }),
          /* @__PURE__ */ e(P, { name: "Carla Martins", size: "lg" }),
          /* @__PURE__ */ e(P, { name: "Daniel Lima", src: "data:image/png;base64,invalid", size: 48 })
        ] }) }),
        /* @__PURE__ */ e(u, { label: "Pessoas em uma mesma atividade", children: /* @__PURE__ */ e(Re, { people: z.map((o) => ({ name: o.label })), max: 4 }) }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Imagens indisponíveis voltam às iniciais. O nome completo continua disponível para leitores de tela." })
      ] });
    case "C07":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ a(g, { selected: f, children: [
            /* @__PURE__ */ a("div", { className: "th-between", children: [
              /* @__PURE__ */ e(s, { name: "mail", size: 28 }),
              /* @__PURE__ */ e(b, { tone: "brand", children: "Mais usado" })
            ] }),
            /* @__PURE__ */ e("h3", { children: "Uma mensagem no momento certo." }),
            /* @__PURE__ */ e("p", { children: "Crie campanhas que aproximam sua marca das pessoas." }),
            /* @__PURE__ */ e(t, { variant: f ? "primary" : "secondary", onClick: () => O(!f), children: f ? "Selecionado" : "Selecionar canal" })
          ] }),
          /* @__PURE__ */ a(g, { children: [
            /* @__PURE__ */ a("div", { className: "th-between", children: [
              /* @__PURE__ */ e(s, { name: "message", size: 28 }),
              /* @__PURE__ */ e(b, { children: "PRO" })
            ] }),
            /* @__PURE__ */ e("h3", { children: "Conversas que continuam." }),
            /* @__PURE__ */ e("p", { children: "Centralize o atendimento e acompanhe cada oportunidade." }),
            /* @__PURE__ */ a(t, { variant: "secondary", onClick: () => i("Detalhes do canal abertos na demonstração."), children: [
              "Conhecer recurso",
              /* @__PURE__ */ e(s, { name: "arrowRight", size: 16 })
            ] })
          ] })
        ] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C08":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a(u, { label: "Separação de conteúdo", children: [
          /* @__PURE__ */ e(h, { variant: "body", children: "Configurações da organização" }),
          /* @__PURE__ */ e(K, {}),
          /* @__PURE__ */ e(h, { variant: "small", children: "Preferências de mensagens e notificações." })
        ] }),
        /* @__PURE__ */ e(K, { label: "ou continue com" }),
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e("span", { children: "E-mail" }),
          /* @__PURE__ */ e(K, { vertical: !0 }),
          /* @__PURE__ */ e("span", { children: "SMS" }),
          /* @__PURE__ */ e(K, { vertical: !0 }),
          /* @__PURE__ */ e("span", { children: "WhatsApp" })
        ] })
      ] });
    case "C09":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Caminho de uma página", children: /* @__PURE__ */ e(ye, { items: [{ label: "Início", onClick: () => i("Início selecionado.") }, { label: "Contatos", onClick: () => i("Lista de contatos selecionada.") }, { label: "Ana Oliveira" }] }) }),
        /* @__PURE__ */ e(u, { label: "Caminho longo, expansível", children: /* @__PURE__ */ e(ye, { maxItems: 4, items: ["Organização", "Marketing", "Campanhas", "E-mail", "Dezembro", "Boas-vindas"].map((o, k, Z) => ({ label: o, onClick: k < Z.length - 1 ? () => i(`${o} selecionado.`) : void 0 })) }) }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C10":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(qe, { label: "Canais de comunicação", items: [{ value: "email", label: "E-mail", count: 24, icon: /* @__PURE__ */ e(s, { name: "mail", size: 16 }), content: /* @__PURE__ */ a(g, { children: [
          /* @__PURE__ */ e(h, { as: "h3", variant: "h3", children: "Suas campanhas de e-mail" }),
          /* @__PURE__ */ e(h, { variant: "small", children: "24 campanhas criadas. A última mensagem foi enviada ontem." })
        ] }) }, { value: "sms", label: "SMS", count: 8, content: /* @__PURE__ */ a(g, { children: [
          /* @__PURE__ */ e(h, { as: "h3", variant: "h3", children: "Mensagens curtas, respostas rápidas" }),
          /* @__PURE__ */ e(h, { variant: "small", children: "8 campanhas de SMS disponíveis nesta demonstração." })
        ] }) }, { value: "whatsapp", label: "WhatsApp", content: /* @__PURE__ */ e(q, { compact: !0, title: "Comece uma conversa", description: "Conecte seu canal para organizar o atendimento.", icon: /* @__PURE__ */ e(s, { name: "message", size: 30 }) }) }, { value: "push", label: "Push", disabled: !0 }] }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Use as setas do teclado para alternar entre abas. A seção indisponível é ignorada na navegação." })
      ] });
    case "C11":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(Be, { label: "Formato dos contatos", options: [{ value: "email", label: "Lista", icon: /* @__PURE__ */ e(s, { name: "list", size: 16 }) }, { value: "grid", label: "Grade", icon: /* @__PURE__ */ e(s, { name: "grid", size: 16 }) }, { value: "map", label: "Mapa", disabled: !0 }], value: N, onValueChange: M }),
        /* @__PURE__ */ e("div", { className: N === "grid" ? "th-demo-grid-three th-demo-grid" : "th-stack", children: z.slice(0, 3).map((o) => /* @__PURE__ */ a(g, { className: "th-demo-row", children: [
          /* @__PURE__ */ e(P, { name: o.label }),
          /* @__PURE__ */ e("span", { children: o.label })
        ] }, o.value)) })
      ] });
    case "C12":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-preview", children: [
          /* @__PURE__ */ e(h, { variant: "small", children: "Mostrando contatos de demonstração" }),
          /* @__PURE__ */ a(h, { as: "span", variant: "h2", children: [
            (S - 1) * X + 1,
            " a ",
            Math.min(S * X, 127)
          ] })
        ] }),
        /* @__PURE__ */ e(ke, { page: S, total: 127, pageSize: X, onPageChange: B, onPageSizeChange: me }),
        /* @__PURE__ */ e(u, { label: "Lista vazia", children: /* @__PURE__ */ e(ke, { page: 1, total: 0, onPageChange: () => {
        } }) })
      ] });
    case "C13":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(re, { trigger: /* @__PURE__ */ a(t, { variant: "secondary", children: [
            "Ações da campanha",
            /* @__PURE__ */ e(s, { name: "chevronDown", size: 16 })
          ] }), items: [{ label: "Editar campanha", icon: /* @__PURE__ */ e(s, { name: "pencil" }), shortcut: "E", onSelect: () => i("Campanha aberta para edição.") }, { label: "Duplicar", icon: /* @__PURE__ */ e(s, { name: "copy" }), onSelect: () => i("Uma cópia foi adicionada à demonstração.") }, { label: "Exportar", icon: /* @__PURE__ */ e(s, { name: "download" }), children: [{ label: "Arquivo CSV", onSelect: () => i("CSV selecionado.") }, { label: "Arquivo JSON", onSelect: () => i("JSON selecionado.") }] }, { label: "Compartilhar", disabled: !0 }, { label: "Excluir", separator: !0, danger: !0, icon: /* @__PURE__ */ e(s, { name: "trash" }), onSelect: () => i("Exclusão simulada. Nenhum dado externo foi alterado.") }] }),
          /* @__PURE__ */ e(re, { context: !0, trigger: /* @__PURE__ */ e(t, { variant: "ghost", children: "Clique com o botão direito" }), items: [{ label: "Copiar nome", onSelect: () => i("Nome selecionado para cópia demonstrativa.") }, { label: "Ver detalhes", onSelect: () => i("Detalhes selecionados pelo menu contextual.") }] })
        ] }),
        n ? /* @__PURE__ */ e(m, { children: n }) : /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Menus com grupos, submenus e opções indisponíveis. Enter seleciona e Esc fecha." })
      ] });
    case "C14":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a(t, { variant: "secondary", icon: /* @__PURE__ */ e(s, { name: "search", size: 18 }), onClick: () => l(!0), children: [
          "Buscar páginas e ações",
          /* @__PURE__ */ e("kbd", { children: "⌘ K" })
        ] }),
        /* @__PURE__ */ e(Ie, { open: d, onOpenChange: l, items: [{ id: "home", label: "Ir para visão geral", group: "Páginas", icon: /* @__PURE__ */ e(s, { name: "home", size: 17 }), onSelect: () => i("Visão geral selecionada.") }, { id: "contacts", label: "Abrir contatos", group: "Páginas", icon: /* @__PURE__ */ e(s, { name: "users", size: 17 }), onSelect: () => i("Contatos selecionados.") }, { id: "campaign", label: "Criar campanha", group: "Ações", shortcut: "C", icon: /* @__PURE__ */ e(s, { name: "plus", size: 17 }), onSelect: () => i("Criação de campanha selecionada.") }, { id: "export", label: "Exportar relatório", group: "Ações", icon: /* @__PURE__ */ e(s, { name: "download", size: 17 }), onSelect: () => i("Exportação de relatório selecionada.") }, { id: "settings", label: "Editar preferências", group: "Conta", icon: /* @__PURE__ */ e(s, { name: "settings", size: 17 }), onSelect: () => i("Preferências selecionadas.") }] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C15":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(fe, { current: Math.min(S - 1, 3), onStepChange: (o) => B(o + 1), steps: [{ title: "Detalhes", description: "Nome e organização" }, { title: "Destinatários", description: "Público da campanha" }, { title: "Conteúdo", description: "Sua mensagem" }, { title: "Revisão", description: "Tudo pronto" }] }),
        /* @__PURE__ */ a(g, { children: [
          /* @__PURE__ */ a(h, { as: "h3", variant: "h3", children: [
            "Etapa ",
            Math.min(S, 4),
            " de 4"
          ] }),
          /* @__PURE__ */ e(h, { variant: "small", children: "Você pode voltar às etapas anteriores sem perder o conteúdo da demonstração." }),
          /* @__PURE__ */ a("div", { className: "th-demo-row", style: { marginTop: 20 }, children: [
            /* @__PURE__ */ e(t, { variant: "secondary", disabled: S === 1, onClick: () => B(S - 1), children: "Voltar" }),
            /* @__PURE__ */ a(t, { disabled: S >= 4, onClick: () => B(S + 1), children: [
              "Continuar",
              /* @__PURE__ */ e(s, { name: "arrowRight", size: 16 })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e(u, { label: "Etapa com pendência", children: /* @__PURE__ */ e(fe, { current: 1, steps: [{ title: "Dados" }, { title: "Validação", error: !0 }, { title: "Conclusão" }] }) })
      ] });
    case "C16":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(Te, { label: "Biblioteca de conteúdo", defaultExpanded: ["campanhas"], nodes: [{ id: "campanhas", label: "Campanhas", children: [{ id: "dezembro", label: "Dezembro", children: [{ id: "boasvindas", label: "Boas-vindas.html" }, { id: "retrospectiva", label: "Retrospectiva.html" }] }, { id: "novembro", label: "Novembro", children: [{ id: "blackfriday", label: "Novidades.html" }] }] }, { id: "imagens", label: "Imagens", children: [{ id: "hero", label: "Capa da campanha.webp", icon: /* @__PURE__ */ e(s, { name: "image", size: 16 }) }] }, { id: "guia", label: "Guia de marca.pdf" }], onValueChange: (o) => i(`Selecionado: ${o}`) }),
        n && /* @__PURE__ */ e(m, { children: n }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Setas para navegar e expandir. Enter ou espaço selecionam o item." })
      ] });
    case "C17":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a(Oe, { onSubmit: (o) => i(`Cadastro validado: ${o.name} · ${o.email}. Dados mantidos apenas nesta demonstração.`), validate: (o) => String(o.name ?? "").trim().length < 3 ? { name: "Nome: informe pelo menos três caracteres." } : {}, children: [
          /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
            /* @__PURE__ */ e(v, { label: "Nome completo", name: "name", placeholder: "Ana Oliveira", required: !0, autoComplete: "name" }),
            /* @__PURE__ */ e(v, { label: "E-mail profissional", name: "email", type: "email", placeholder: "ana@empresa.com.br", required: !0, autoComplete: "email" })
          ] }),
          /* @__PURE__ */ e(D, { label: "Aceito receber atualizações desta demonstração", name: "consent", required: !0 }),
          /* @__PURE__ */ e("div", { children: /* @__PURE__ */ a(t, { type: "submit", children: [
            "Validar formulário",
            /* @__PURE__ */ e(s, { name: "arrowRight", size: 16 })
          ] }) })
        ] }),
        n && /* @__PURE__ */ e(y, { tone: "success", title: "Tudo certo", children: n })
      ] });
    case "C18":
      return /* @__PURE__ */ e(r, { children: /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
        /* @__PURE__ */ e(v, { label: "Nome da campanha", hint: "Aparece apenas para a sua equipe.", value: A, onChange: (o) => V(o.target.value) }),
        /* @__PURE__ */ e(v, { label: "Buscar contatos", type: "search", placeholder: "Nome, e-mail ou empresa", icon: /* @__PURE__ */ e(s, { name: "search", size: 17 }) }),
        /* @__PURE__ */ e(v, { label: "Senha", type: "password", defaultValue: "UmExemplo123!" }),
        /* @__PURE__ */ e(v, { label: "E-mail", type: "email", defaultValue: "contato@", error: "Informe um e-mail válido, como nome@empresa.com.br." }),
        /* @__PURE__ */ e(v, { label: "CPF", mask: "cpf", placeholder: "000.000.000-00", inputMode: "numeric" }),
        /* @__PURE__ */ e(v, { label: "CNPJ", mask: "cnpj", placeholder: "00.000.000/0000-00", inputMode: "numeric" }),
        /* @__PURE__ */ e(v, { label: "Telefone", mask: "phone", placeholder: "(11) 99999-9999", inputMode: "tel" }),
        /* @__PURE__ */ e(v, { label: "Orçamento", mask: "currency", placeholder: "R$ 0,00", inputMode: "numeric" }),
        /* @__PURE__ */ e(v, { label: "Organização", value: "Empresa de demonstração", disabled: !0 }),
        /* @__PURE__ */ e(v, { label: "Identificador", value: "org_demo_001", readOnly: !0, hint: "Este identificador é somente leitura." })
      ] }) });
    case "C19":
      return /* @__PURE__ */ e(r, { children: /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
        /* @__PURE__ */ e(Q, { label: "Descrição da campanha", placeholder: "Conte em poucas palavras o objetivo da campanha…", maxLength: 280, showCount: !0, autoGrow: !0, hint: "A altura acompanha o conteúdo, até o limite definido." }),
        /* @__PURE__ */ e(Q, { label: "Observações internas", defaultValue: "Precisamos revisar o título antes do envio.", rows: 5 }),
        /* @__PURE__ */ e(Q, { label: "Mensagem obrigatória", error: "Adicione uma mensagem antes de continuar." }),
        /* @__PURE__ */ e(Q, { label: "Histórico preservado", defaultValue: "Esta mensagem já foi enviada.", disabled: !0 })
      ] }) });
    case "C20":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(te, { label: "Quantidade de contatos", value: w, onValueChange: I, min: 0, max: 1e3, step: 10, hint: "De 0 a 1.000, em incrementos de 10." }),
          /* @__PURE__ */ e(te, { label: "Desconto percentual", defaultValue: 7.5, step: 0.5, max: 100 }),
          /* @__PURE__ */ e(te, { label: "Quantidade indisponível", defaultValue: 10, disabled: !0 })
        ] }),
        /* @__PURE__ */ a(m, { children: [
          "Quantidade selecionada: ",
          w
        ] })
      ] });
    case "C21":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(R, { label: "Canal da campanha", value: N, onChange: (o) => M(o.target.value), options: [{ value: "email", label: "E-mail", group: "Mensagens" }, { value: "sms", label: "SMS", group: "Mensagens" }, { value: "whatsapp", label: "WhatsApp", group: "Mensagens" }, { value: "push", label: "Notificações push", disabled: !0, group: "Em breve" }] }),
          /* @__PURE__ */ e(R, { label: "Responsável", placeholder: "Selecione uma pessoa", options: z, hint: "Uma pessoa da sua organização." }),
          /* @__PURE__ */ e(R, { label: "Plano", options: [{ value: "free", label: "Gratuito" }], disabled: !0 }),
          /* @__PURE__ */ e(R, { label: "Público", placeholder: "Selecione uma lista", options: [], error: "Adicione uma lista para continuar." })
        ] }),
        /* @__PURE__ */ a(m, { children: [
          "Canal selecionado: ",
          N
        ] })
      ] });
    case "C22":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(J, { label: "Buscar responsável", options: z, defaultValue: "ana" }),
          /* @__PURE__ */ e(J, { label: "Pessoas da equipe", options: z, multiple: !0, value: ce, onValueChange: (o) => de(Array.isArray(o) ? o : [o]) }),
          /* @__PURE__ */ e(J, { label: "Opções indisponíveis", options: z, disabled: !0 }),
          /* @__PURE__ */ e(J, { label: "Busca com espera demonstrativa", options: z, loading: $, onSearchChange: () => j(!0) })
        ] }),
        /* @__PURE__ */ a(m, { children: [
          "Pessoas selecionadas: ",
          ce.map((o) => z.find((k) => k.value === o)?.label).join(", ") || "Nenhuma"
        ] })
      ] });
    case "C23":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-stack", children: [
          /* @__PURE__ */ e(D, { label: "Receber resumo semanal", description: "Uma visão dos resultados no seu e-mail, toda segunda-feira.", checked: f, onChange: (o) => O(o.target.checked) }),
          /* @__PURE__ */ e(D, { label: "Selecionar todos os contatos", indeterminate: !0, description: "Há itens selecionados em parte da lista." }),
          /* @__PURE__ */ e(D, { label: "Recurso indisponível no plano", disabled: !0 }),
          /* @__PURE__ */ e(D, { label: "Preferência obrigatória", defaultChecked: !0, disabled: !0 })
        ] }),
        /* @__PURE__ */ a(m, { children: [
          "Resumo semanal: ",
          f ? "ativado" : "desativado"
        ] })
      ] });
    case "C24":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(Ce, { label: "Tipo de campanha", defaultValue: "regular", cards: !0, options: [{ value: "regular", label: "Campanha regular", description: "Uma mensagem para o público escolhido." }, { value: "ab", label: "Teste A/B", description: "Compare duas versões e descubra a melhor." }], onValueChange: (o) => i(`Tipo selecionado: ${o === "ab" ? "Teste A/B" : "Campanha regular"}`) }),
        /* @__PURE__ */ e(Ce, { label: "Quando começar?", defaultValue: "now", options: [{ value: "now", label: "Assim que estiver pronta" }, { value: "later", label: "Agendar para outro momento" }, { value: "smart", label: "Melhor horário para cada contato", description: "Disponível no plano avançado.", disabled: !0 }] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C25":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-stack", children: [
          /* @__PURE__ */ e(G, { label: "Notificações por e-mail", description: "Receba avisos sobre sua conta e campanhas.", checked: f, onCheckedChange: O }),
          /* @__PURE__ */ e(G, { label: "Relatório semanal", defaultChecked: !0 }),
          /* @__PURE__ */ e(G, { label: "Mensagens promocionais" }),
          /* @__PURE__ */ e(G, { label: "Autenticação obrigatória", description: "Definida pelo administrador da organização.", defaultChecked: !0, disabled: !0 })
        ] }),
        /* @__PURE__ */ a(m, { children: [
          "Notificações: ",
          f ? "ativadas" : "desativadas"
        ] })
      ] });
    case "C26":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(ne, { label: "Limite de consumo", value: w, onValueChange: (o) => I(Array.isArray(o) ? o[0] : o), min: 0, max: 100, marks: [0, 25, 50, 75, 100], formatValue: (o) => `${o}%` }),
        /* @__PURE__ */ e(ne, { label: "Faixa de orçamento", defaultValue: [200, 800], min: 0, max: 1e3, step: 50, marks: [0, 500, 1e3], formatValue: (o) => `R$ ${o}` }),
        /* @__PURE__ */ e(ne, { label: "Preferência bloqueada", defaultValue: 40, disabled: !0 })
      ] });
    case "C27":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(ie, { label: "Data de envio", defaultValue: "2026-12-20", min: "2026-12-01", max: "2027-12-31", onValueChange: (o) => i(`Data selecionada: ${o}`) }),
        /* @__PURE__ */ e(ie, { label: "Período da campanha", range: !0, defaultValue: "2026-12-12" }),
        /* @__PURE__ */ e(ie, { label: "Data e hora da publicação", includeTime: !0 }),
        n && /* @__PURE__ */ e(m, { children: n }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "O seletor usa a experiência nativa do navegador. Datas finais respeitam o início do intervalo." })
      ] });
    case "C28":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(oe, { label: "Horário de envio", defaultValue: "09:30", timezone: "America/Sao_Paulo", min: "08:00", max: "18:00", onValueChange: (o) => i(`Envio selecionado para ${o}.`) }),
          /* @__PURE__ */ e(oe, { label: "Janela de atendimento", defaultValue: "14:00", step: 900, timezone: "America/New_York" }),
          /* @__PURE__ */ e(oe, { label: "Horário já confirmado", defaultValue: "10:00", disabled: !0 })
        ] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C29":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(ge, { label: "Marcadores da campanha", defaultValue: ["Boas-vindas", "Dezembro"], suggestions: ["Clientes ativos", "Novos contatos", "Relacionamento", "Eventos"], max: 6, validate: (o) => o.length < 3 ? "Use pelo menos três caracteres." : void 0, onValueChange: (o) => i(o.join(", ")) }),
        /* @__PURE__ */ e(ge, { label: "Destinatários por e-mail", placeholder: "nome@empresa.com.br", validate: (o) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o) ? void 0 : "Digite um endereço de e-mail válido." }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Enter ou vírgula adicionam. Backspace em um campo vazio remove o último marcador." }),
        n && /* @__PURE__ */ a(m, { children: [
          "Marcadores: ",
          n
        ] })
      ] });
    case "C30":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(Me, { label: "Adicione os arquivos da campanha", accept: "image/*,.pdf,.csv", maxSizeMB: 5, maxFiles: 5 }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Seleção e prévia são locais. Nenhum arquivo é enviado para um servidor nesta demonstração." })
      ] });
    case "C31":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(be, { label: "Código enviado para seu e-mail", onComplete: (o) => i(`Código completo: ${o}. Verificação apenas demonstrativa.`) }),
        /* @__PURE__ */ e(be, { label: "Código de quatro dígitos", length: 4, defaultValue: "12" }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Você pode colar o código inteiro, usar as setas e apagar para voltar." }),
        n && /* @__PURE__ */ e(y, { tone: "success", children: n })
      ] });
    case "C32":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(ve, { label: "Cor da campanha", onValueChange: (o) => i(o) }),
          /* @__PURE__ */ e(ve, { label: "Cor secundária", defaultValue: "#b7f59b", swatches: ["#b7f59b", "#bfdbfe", "#ddd6fe", "#fecdc5", "#fde68a"] })
        ] }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "O contraste é calculado para texto branco e preto sobre a cor escolhida. Isso não substitui a revisão de toda a interface." }),
        n && /* @__PURE__ */ a(m, { children: [
          "Cor escolhida: ",
          n
        ] })
      ] });
    case "C33":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Uma avaliação por teclado ou clique", children: /* @__PURE__ */ e(pe, { label: "Como foi sua experiência?", defaultValue: 4, onValueChange: (o) => i(`${o} ${o === 1 ? "estrela" : "estrelas"}`) }) }),
        /* @__PURE__ */ e(u, { label: "Avaliação somente leitura", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(pe, { label: "Avaliação dos clientes", value: 5, readOnly: !0 }),
          /* @__PURE__ */ e("span", { className: "th-small th-muted", children: "5 de 5" })
        ] }) }),
        n && /* @__PURE__ */ a(m, { children: [
          "Avaliação enviada localmente: ",
          n
        ] })
      ] });
    case "C34":
      return /* @__PURE__ */ e(ha, {});
    case "C35":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Clique no texto para editar", children: /* @__PURE__ */ e(Ve, { value: A, label: "Nome da campanha", onSave: (o) => {
          V(o), i("Nome atualizado na demonstração.");
        }, validate: (o) => o.trim().length < 3 ? "Use pelo menos três caracteres." : void 0 }) }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Enter salva, Esc cancela e o foco volta ao texto. Uma validação impede nomes vazios." }),
        n && /* @__PURE__ */ e(y, { tone: "success", children: n })
      ] });
    case "C36":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(y, { title: "Seu domínio está pronto", tone: "success", children: "As configurações foram verificadas na demonstração." }),
        /* @__PURE__ */ e(y, { title: "Seu limite está próximo", tone: "warning", action: /* @__PURE__ */ e(t, { size: "sm", variant: "secondary", onClick: () => i("Opções de consumo abertas na demonstração."), children: "Consultar consumo" }), children: "Você utilizou 85% do volume disponível." }),
        /* @__PURE__ */ e(y, { title: "Não foi possível concluir", tone: "danger", children: "Revise os campos indicados e tente novamente." }),
        f && /* @__PURE__ */ e(y, { title: "Uma novidade para sua equipe", tone: "info", onClose: () => O(!1), children: "Agora você pode organizar seus contatos em novas listas." }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C37":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { onClick: () => {
            M("success"), l(!0);
          }, children: "Mostrar confirmação" }),
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => {
            M("danger"), l(!0);
          }, children: "Mostrar erro" }),
          /* @__PURE__ */ e(t, { variant: "ghost", onClick: () => {
            M("undo"), l(!0);
          }, children: "Excluir com desfazer" })
        ] }),
        /* @__PURE__ */ e(Pe, { open: d, onOpenChange: l, tone: N === "danger" ? "danger" : "success", title: N === "danger" ? "Não foi possível salvar" : N === "undo" ? "Item removido da lista" : "Alterações salvas", description: N === "danger" ? "A demonstração está sem conexão. Tente novamente." : "Ação realizada apenas nesta demonstração.", action: N === "undo" ? { label: "Desfazer", onClick: () => i("Item restaurado à lista demonstrativa.") } : void 0 }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "O aviso fecha automaticamente. A contagem pausa quando recebe foco ou o ponteiro." }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C38":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(_, { content: "Copiar o identificador da campanha", children: /* @__PURE__ */ e(t, { variant: "secondary", "aria-label": "Copiar identificador", icon: /* @__PURE__ */ e(s, { name: "copy", size: 18 }), onClick: () => {
            navigator.clipboard?.writeText("campaign_demo_001").then(() => i("Identificador copiado.")).catch(() => i("Identificador: campaign_demo_001"));
          } }) }),
          /* @__PURE__ */ e(_, { content: "O total considera apenas contatos com inscrição ativa.", children: /* @__PURE__ */ e(t, { variant: "ghost", "aria-label": "Ajuda sobre contatos ativos", icon: /* @__PURE__ */ e(s, { name: "help", size: 19 }) }) }),
          /* @__PURE__ */ e(_, { content: "Você pode adicionar até cinco pessoas nesta demonstração.", side: "right", children: /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => i("Seleção de pessoas iniciada."), children: "Adicionar pessoa" }) })
        ] }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Passe o ponteiro ou navegue com Tab para revelar a ajuda. Esc fecha a dica." }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C39":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(he, { title: "Filtrar contatos", trigger: /* @__PURE__ */ e(t, { variant: "secondary", icon: /* @__PURE__ */ e(s, { name: "filter", size: 17 }), children: "Filtros rápidos" }), children: /* @__PURE__ */ a("div", { className: "th-stack", children: [
            /* @__PURE__ */ e(R, { label: "Status", options: [{ value: "all", label: "Todos os contatos" }, { value: "active", label: "Ativos" }, { value: "inactive", label: "Inativos" }], onChange: (o) => i(`Filtro selecionado: ${o.target.selectedOptions[0].text}`) }),
            /* @__PURE__ */ e(D, { label: "Somente com e-mail confirmado", checked: f, onChange: (o) => O(o.target.checked) })
          ] }) }),
          /* @__PURE__ */ e(he, { title: "Sobre este indicador", align: "end", trigger: /* @__PURE__ */ e(t, { variant: "ghost", icon: /* @__PURE__ */ e(s, { name: "info", size: 17 }), children: "Entender a métrica" }), children: /* @__PURE__ */ e(h, { variant: "small", children: "A taxa de abertura compara os contatos que abriram a mensagem com o total de entregas." }) })
        ] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C40":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { onClick: () => l(!0), children: "Criar uma lista" }),
          /* @__PURE__ */ e(t, { variant: "danger", onClick: () => x(!0), children: "Excluir lista" })
        ] }),
        /* @__PURE__ */ e(ae, { open: d, onOpenChange: l, title: "Uma nova lista começa aqui.", description: "Escolha um nome fácil de reconhecer pela sua equipe.", footer: /* @__PURE__ */ a(L, { children: [
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => l(!1), children: "Cancelar" }),
          /* @__PURE__ */ e(t, { disabled: A.trim().length < 3, onClick: () => {
            i(`Lista “${A}” criada na demonstração.`), l(!1);
          }, children: "Criar lista" })
        ] }), children: /* @__PURE__ */ e(v, { label: "Nome da lista", autoFocus: !0, value: A, onChange: (o) => V(o.target.value), hint: "Use pelo menos três caracteres." }) }),
        /* @__PURE__ */ e(ae, { open: C, onOpenChange: x, title: "Excluir esta lista?", description: "Os contatos permanecem na organização. Apenas a lista demonstrativa será removida.", footer: /* @__PURE__ */ a(L, { children: [
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => x(!1), children: "Manter lista" }),
          /* @__PURE__ */ e(t, { variant: "danger", onClick: () => {
            x(!1), i("Lista removida da demonstração.");
          }, children: "Excluir lista" })
        ] }) }),
        n && /* @__PURE__ */ e(y, { tone: "success", children: n })
      ] });
    case "C41":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => l(!0), icon: /* @__PURE__ */ e(s, { name: "settings", size: 17 }), children: "Configurar colunas" }),
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => x(!0), icon: /* @__PURE__ */ e(s, { name: "user", size: 17 }), children: "Detalhes do contato" })
        ] }),
        /* @__PURE__ */ e(ue, { open: d, onOpenChange: l, title: "Organize sua visualização", description: "Escolha quais informações aparecem na lista.", footer: /* @__PURE__ */ a(L, { children: [
          /* @__PURE__ */ e(t, { variant: "secondary", onClick: () => l(!1), children: "Cancelar" }),
          /* @__PURE__ */ e(t, { onClick: () => {
            l(!1), i("Colunas atualizadas localmente.");
          }, children: "Salvar visualização" })
        ] }), children: /* @__PURE__ */ e("div", { className: "th-stack", children: ["Nome completo", "E-mail", "Empresa", "Telefone", "Data de criação"].map((o, k) => /* @__PURE__ */ e(D, { label: o, defaultChecked: k < 3 }, o)) }) }),
        /* @__PURE__ */ e(ue, { open: C, onOpenChange: x, title: "Ana Oliveira", description: "Informações do contato demonstrativo.", children: /* @__PURE__ */ a("div", { className: "th-stack", children: [
          /* @__PURE__ */ e(P, { name: "Ana Oliveira", size: "lg" }),
          /* @__PURE__ */ e(v, { label: "E-mail", value: "ana@exemplo.com.br", readOnly: !0 }),
          /* @__PURE__ */ e(v, { label: "Empresa", value: "Aurora Studio", readOnly: !0 }),
          /* @__PURE__ */ e(b, { tone: "success", dot: !0, children: "Inscrição ativa" }),
          /* @__PURE__ */ e(y, { tone: "info", children: "Nenhuma informação real de cliente é usada neste exemplo." })
        ] }) }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C42":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(H, { label: "Importação de contatos", value: w }),
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { variant: "secondary", size: "sm", disabled: w <= 0, onClick: () => I(Math.max(0, w - 10)), children: "Diminuir" }),
          /* @__PURE__ */ e(t, { variant: "secondary", size: "sm", disabled: w >= 100, onClick: () => I(Math.min(100, w + 10)), children: "Avançar" })
        ] }),
        /* @__PURE__ */ e(H, { label: "Validando arquivo…" }),
        /* @__PURE__ */ e(H, { label: "Importação concluída", value: 100, tone: "success" }),
        /* @__PURE__ */ e(H, { label: "Processamento interrompido", value: 38, tone: "danger" })
      ] });
    case "C43":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(u, { label: "Tamanhos", children: /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(U, { size: 16, label: "Carregando detalhes" }),
          /* @__PURE__ */ e(U, { size: 24 }),
          /* @__PURE__ */ e(U, { size: 36, label: "Carregando relatório" })
        ] }) }),
        /* @__PURE__ */ e(u, { label: "Contexto da ação", children: /* @__PURE__ */ e(t, { loading: !0, children: "Salvando alterações" }) }),
        /* @__PURE__ */ a("div", { className: "th-demo-preview th-demo-row", children: [
          /* @__PURE__ */ e(U, { size: 18 }),
          /* @__PURE__ */ e("span", { className: "th-small", children: "Estamos preparando a prévia da campanha." })
        ] })
      ] });
    case "C44":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(g, { children: /* @__PURE__ */ a("div", { className: "th-stack", children: [
            /* @__PURE__ */ e(E, { height: 140 }),
            /* @__PURE__ */ e(E, { width: "72%", height: 20 }),
            /* @__PURE__ */ e(E, {}),
            /* @__PURE__ */ e(E, { width: "55%" })
          ] }) }),
          /* @__PURE__ */ e("div", { className: "th-stack", children: [0, 1, 2].map((o) => /* @__PURE__ */ a("div", { className: "th-demo-skeleton-row", children: [
            /* @__PURE__ */ e(E, { circle: !0, width: 42, height: 42 }),
            /* @__PURE__ */ a("div", { children: [
              /* @__PURE__ */ e(E, { width: `${80 - o * 12}%` }),
              /* @__PURE__ */ e(E, { width: "45%", height: 10 })
            ] })
          ] }, o)) })
        ] }),
        /* @__PURE__ */ e("p", { className: "th-demo-note", children: "O esqueleto mantém o espaço do conteúdo durante o carregamento. Os elementos decorativos ficam ocultos para leitores de tela." })
      ] });
    case "C45":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ e(q, { title: "Sua primeira campanha começa aqui.", description: "Escolha um canal e prepare uma mensagem que as pessoas queiram receber.", icon: /* @__PURE__ */ e(s, { name: "mail", size: 35 }), action: /* @__PURE__ */ e(t, { onClick: () => i("Criação da primeira campanha iniciada."), icon: /* @__PURE__ */ e(s, { name: "plus", size: 16 }), children: "Criar campanha" }) }),
        /* @__PURE__ */ a("div", { className: "th-demo-grid", children: [
          /* @__PURE__ */ e(g, { children: /* @__PURE__ */ e(q, { compact: !0, title: "Nenhum resultado", description: "Tente outro nome ou remova um dos filtros.", icon: /* @__PURE__ */ e(s, { name: "search", size: 27 }), action: /* @__PURE__ */ e(t, { size: "sm", variant: "secondary", onClick: () => i("Filtros removidos da demonstração."), children: "Limpar filtros" }) }) }),
          /* @__PURE__ */ e(g, { children: /* @__PURE__ */ e(q, { compact: !0, title: "Acesso limitado", description: "Seu perfil não tem permissão para consultar esta seção.", icon: /* @__PURE__ */ e(s, { name: "lock", size: 27 }), action: /* @__PURE__ */ e(t, { size: "sm", variant: "secondary", onClick: () => i("Orientação de acesso exibida. Nenhuma solicitação foi enviada."), children: "Ver orientação" }) }) })
        ] }),
        n && /* @__PURE__ */ e(m, { children: n })
      ] });
    case "C46":
      return /* @__PURE__ */ a(r, { children: [
        /* @__PURE__ */ a("div", { className: "th-demo-row", children: [
          /* @__PURE__ */ e(t, { onClick: () => l(!0), icon: /* @__PURE__ */ e(s, { name: "play", size: 16 }), children: "Conhecer esta área" }),
          /* @__PURE__ */ e("p", { className: "th-demo-note", children: "O tour pode ser interrompido e retomado durante esta visita." })
        ] }),
        /* @__PURE__ */ a("div", { className: "th-demo-tour-grid", children: [
          /* @__PURE__ */ a(g, { id: `${T}-contacts`, children: [
            /* @__PURE__ */ e(s, { name: "users", size: 26 }),
            /* @__PURE__ */ e("h4", { children: "1. Seus contatos" }),
            /* @__PURE__ */ e("p", { children: "O ponto de partida para criar relações melhores." })
          ] }),
          /* @__PURE__ */ a(g, { id: `${T}-campaigns`, children: [
            /* @__PURE__ */ e(s, { name: "mail", size: 26 }),
            /* @__PURE__ */ e("h4", { children: "2. Suas campanhas" }),
            /* @__PURE__ */ e("p", { children: "Transforme uma boa ideia na próxima conversa." })
          ] }),
          /* @__PURE__ */ a(g, { id: `${T}-results`, children: [
            /* @__PURE__ */ e(s, { name: "zap", size: 26 }),
            /* @__PURE__ */ e("h4", { children: "3. Seus resultados" }),
            /* @__PURE__ */ e("p", { children: "Acompanhe o que funcionou e planeje o próximo passo." })
          ] })
        ] }),
        /* @__PURE__ */ e(De, { open: d, onOpenChange: l, onComplete: () => i("Tour concluído. Você já conhece os três pontos principais."), steps: [{ target: `[id="${T}-contacts"]`, title: "Comece pelas pessoas.", description: "Nesta área você organiza os contatos que fazem parte da sua operação." }, { target: `[id="${T}-campaigns"]`, title: "Dê vida à sua mensagem.", description: "Escolha um canal, prepare o conteúdo e revise a campanha antes de continuar." }, { target: `[id="${T}-results"]`, title: "Aprenda com cada conversa.", description: "Acompanhe resultados claros para decidir o próximo passo da sua estratégia." }] }),
        n && /* @__PURE__ */ e(y, { tone: "success", children: n })
      ] });
    default:
      return /* @__PURE__ */ e(q, { compact: !0, title: "Componente não encontrado", description: `Não existe demonstração core para o identificador ${c}.` });
  }
}
function ha() {
  const [c, d] = p(["ana", "carla"]);
  return /* @__PURE__ */ a(r, { children: [
    /* @__PURE__ */ e($e, { options: z, value: c, onValueChange: d, labels: ["Pessoas da equipe", "Nesta campanha"] }),
    /* @__PURE__ */ a(m, { children: [
      "Participantes: ",
      c.map((l) => z.find((C) => C.value === l)?.label).join(", ") || "Nenhum"
    ] }),
    /* @__PURE__ */ e("p", { className: "th-demo-note", children: "Busque nas duas listas, selecione pessoas e use as setas para transferir. A seleção em lote considera os resultados visíveis." })
  ] });
}
const Ne = ["Marina Costa", "Lucas Martins", "Beatriz Santos", "Gabriel Almeida", "Carolina Ribeiro", "Rafael Oliveira", "Juliana Mendes", "Pedro Azevedo", "Ana Cardoso", "Felipe Rocha", "Camila Dias", "Bruno Nogueira"], we = Array.from({ length: 28 }, (c, d) => ({ id: String(d + 1), name: Ne[d % Ne.length] + (d >= 12 ? ` ${["Silva", "Lima"][Math.floor(d / 12) - 1]}` : ""), email: `contato${d + 1}@exemplo.com`, company: ["Estúdio Aurora", "Ponto Criativo", "Horizonte Digital", "Casa Verde"][d % 4], status: d % 5 === 0 ? "Pendente" : "Ativo", score: 40 + d * 7 % 60, city: ["São Paulo", "Campinas", "Atibaia", "Santos"][d % 4] })), pa = [{ label: "Seg", value: 1280, secondary: 820 }, { label: "Ter", value: 1690, secondary: 1010 }, { label: "Qua", value: 1420, secondary: 920 }, { label: "Qui", value: 2130, secondary: 1320 }, { label: "Sex", value: 1940, secondary: 1210 }, { label: "Sáb", value: 2510, secondary: 1450 }, { label: "Dom", value: 2870, secondary: 1810 }], F = { display: "grid", gap: 20 };
function va() {
  const [c, d] = p("");
  return /* @__PURE__ */ a("div", { style: F, children: [
    /* @__PURE__ */ e(Ae, { title: "Contatos da organização", data: we, columns: [{ key: "name", label: "Nome", render: (l) => /* @__PURE__ */ a("span", { style: { display: "flex", alignItems: "center", gap: 9 }, children: [
      /* @__PURE__ */ e(P, { name: l.name, size: 28 }),
      /* @__PURE__ */ e("strong", { children: l.name })
    ] }) }, { key: "email", label: "E-mail" }, { key: "company", label: "Empresa" }, { key: "status", label: "Status", render: (l) => /* @__PURE__ */ e(b, { tone: l.status === "Ativo" ? "success" : "warning", dot: !0, children: l.status }) }, { key: "score", label: "Pontuação" }, { key: "city", label: "Cidade" }], onRowClick: (l) => d(l.name), editable: !0, pageSize: 5 }),
    c && /* @__PURE__ */ a("p", { role: "status", className: "th-ad-note", children: [
      "Registro selecionado: ",
      /* @__PURE__ */ e("strong", { children: c }),
      ". O componente entrega o registro à ação do produto."
    ] })
  ] });
}
function ba() {
  const [c, d] = p("area");
  return /* @__PURE__ */ a("div", { style: F, children: [
    /* @__PURE__ */ e("div", { className: "th-ad-actions", role: "group", "aria-label": "Tipo de gráfico", children: [{ id: "line", label: "Linha" }, { id: "area", label: "Área" }, { id: "bar", label: "Barras" }, { id: "stacked", label: "Empilhado" }, { id: "donut", label: "Rosca" }, { id: "distribution", label: "Distribuição" }].map((l) => /* @__PURE__ */ e(Se, { "aria-pressed": c === l.id, onClick: () => d(l.id), children: l.label }, l.id)) }),
    /* @__PURE__ */ e(ua, { type: c, data: pa, title: "Interações ao longo da semana" })
  ] });
}
function ga() {
  const c = { id: "root", condition: "and", rules: [{ id: "one", field: "status", operator: "equals", value: "Ativo" }, { id: "two", field: "score", operator: "greater", value: "70" }] }, [d, l] = p(c), [C, x] = p(c), A = we.filter((V) => da(C, V));
  return /* @__PURE__ */ a("div", { style: F, children: [
    /* @__PURE__ */ e(ma, { value: d, onChange: l, fields: [{ key: "name", label: "Nome" }, { key: "status", label: "Status" }, { key: "score", label: "Pontuação", type: "number" }, { key: "city", label: "Cidade" }], onApply: x }),
    /* @__PURE__ */ a("div", { className: "th-ad-selection", role: "status", children: [
      /* @__PURE__ */ e(_e, { size: 17 }),
      /* @__PURE__ */ a("strong", { children: [
        A.length,
        " contatos correspondem ao filtro aplicado."
      ] })
    ] }),
    /* @__PURE__ */ e(Ae, { data: A, title: "Resultado do segmento", columns: [{ key: "name", label: "Nome" }, { key: "status", label: "Status" }, { key: "score", label: "Pontuação" }], pageSize: 3 })
  ] });
}
function Ca() {
  const [c, d] = p("json"), l = { json: `{
  "workspace": "aurora",
  "theme": "citrus",
  "contacts": 12840,
  "active": true
}`, typescript: `type Contact = { id: string; name: string };

export function welcome(contact: Contact) {
  return \`Olá, \${contact.name}!\`;
}`, javascript: `const contacts = [
  { name: "Marina", active: true },
  { name: "Lucas", active: false }
];

const active = contacts.filter(contact => contact.active);`, css: `.contact-card {
  padding: var(--th-space);
  background: var(--th-surface);
  color: var(--th-text);
  border-radius: var(--th-radius);
}`, text: `Seu conteúdo começa aqui.

Edite este documento com os atalhos do editor.` };
  return /* @__PURE__ */ a("div", { style: F, children: [
    /* @__PURE__ */ e("div", { className: "th-ad-actions", children: ["json", "typescript", "javascript", "css", "text"].map((C) => /* @__PURE__ */ e(Se, { "aria-pressed": c === C, onClick: () => d(C), children: C }, C)) }),
    /* @__PURE__ */ e(ca, { language: c, value: l[c ?? "json"], height: "300px" }, c)
  ] });
}
function Y(c, d, l = "#B7F59B") {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="560" viewBox="0 0 1000 560"><rect width="1000" height="560" rx="24" fill="${l}"/><rect x="440" y="80" width="500" height="400" rx="16" fill="#fff" stroke="#1B2921" stroke-width="2"/><rect x="460" y="100" width="90" height="360" rx="9" fill="#F2F7ED"/><path d="M480 130h45M480 160h35M480 190h45M480 220h28" stroke="#6B796F" stroke-width="5" stroke-linecap="round"/><rect x="570" y="110" width="180" height="13" rx="5" fill="#26392C"/><rect x="570" y="145" width="150" height="90" rx="8" fill="#EFF6E9"/><rect x="740" y="145" width="170" height="90" rx="8" fill="#F7F3E8"/><path d="M585 400v-115h310" fill="none" stroke="#D8E2D3" stroke-width="2"/><path d="M600 379l60-35 60 12 60-54 60 15 50-42" fill="none" stroke="#2B5338" stroke-width="5" stroke-linecap="round"/><circle cx="890" cy="275" r="7" fill="#2B5338"/><text x="58" y="210" font-family="Arial,sans-serif" font-size="17" font-weight="bold" fill="#294032">THAMIEL UI LITE</text><text x="58" y="268" font-family="Arial,sans-serif" font-size="36" font-weight="bold" fill="#17251B">${c}</text><text x="58" y="308" font-family="Arial,sans-serif" font-size="19" fill="#354F3D">${d}</text><rect x="58" y="352" width="163" height="42" rx="21" fill="#17251B"/><text x="83" y="378" font-family="Arial,sans-serif" font-size="13" fill="#fff">Uma base, muitos usos</text></svg>`);
}
function Aa({ id: c }) {
  switch (c) {
    case "C47":
      return /* @__PURE__ */ e(va, {});
    case "C48":
      return /* @__PURE__ */ e(sa, { items: [{ label: "Nome completo", value: "Marina Costa" }, { label: "E-mail", value: "marina@exemplo.com" }, { label: "Organização", value: "Estúdio Aurora" }, { label: "Status", value: /* @__PURE__ */ e(b, { tone: "success", dot: !0, children: "Ativo" }) }, { label: "Criado em", value: "12 de dezembro de 2026" }, { label: "Plano", value: "Profissional" }] });
    case "C49":
      return /* @__PURE__ */ e(ze, { selectable: !0, items: [{ id: "one", title: "Relatório de novembro", description: "Atualizado há 2 horas", group: "Documentos", icon: /* @__PURE__ */ e(Ue, { size: 19 }), meta: "PDF · 248 KB" }, { id: "two", title: "Identidade da marca", description: "6 arquivos compartilhados", group: "Documentos", icon: /* @__PURE__ */ e(W, { size: 19 }), meta: "Pasta" }, { id: "three", title: "Marina Costa", description: "Responsável pelo projeto", group: "Equipe", icon: /* @__PURE__ */ e(He, { size: 19 }), meta: /* @__PURE__ */ e(b, { tone: "success", children: "Ativa" }) }] });
    case "C50":
      return /* @__PURE__ */ e(je, { multiple: !0, items: [{ id: "one", title: "Como instalar em um novo projeto?", content: "Instale os pacotes de tokens e componentes, carregue os estilos e envolva a aplicação com o provedor de tema." }, { id: "two", title: "Posso usar minha própria paleta?", content: "Sim. As cores são definidas por tokens semânticos. Valide contraste e estados antes de distribuir um novo tema." }, { id: "three", title: "A biblioteca inclui serviços de backend?", content: "As interfaces recebem dados e ações por propriedades. Autenticação, envio e pagamentos são integrados por cada produto." }] });
    case "C51":
      return /* @__PURE__ */ e(la, { items: [{ id: "1", title: "Contato adicionado à lista", description: "Marina Costa foi adicionada à lista Clientes ativos.", time: "Hoje, 09:42", status: "success" }, { id: "2", title: "Mensagem de boas vindas entregue", description: "O contato recebeu a primeira comunicação da jornada.", time: "Hoje, 09:43", status: "success", icon: /* @__PURE__ */ e(Le, { size: 12 }) }, { id: "3", title: "Perfil atualizado", description: "Organização e cidade foram preenchidas.", time: "Hoje, 10:15" }, { id: "4", title: "Aguardando retorno", description: "Próximo contato previsto para amanhã.", time: "Há 15 minutos", status: "warning" }] });
    case "C52":
      return /* @__PURE__ */ a("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16 }, children: [
        /* @__PURE__ */ e(se, { label: "Contatos ativos", value: "12.840", change: "12,4%", trend: [12, 24, 21, 33, 39, 35, 49, 59] }),
        /* @__PURE__ */ e(se, { label: "Taxa de abertura", value: "42,8%", change: "4,2%", trend: "up" }),
        /* @__PURE__ */ e(se, { label: "Tempo de resposta", value: "2m 14s", change: "−18%", trend: "down", sentiment: "positive", description: "mais rápido neste mês" })
      ] });
    case "C53":
      return /* @__PURE__ */ e(ba, {});
    case "C54":
      return /* @__PURE__ */ e(ra, { events: [{ id: "1", title: "Revisão de campanha", date: "2026-12-10", time: "10:00" }, { id: "2", title: "Reunião de produto", date: "2026-12-12", time: "14:30" }, { id: "3", title: "Enviar relatório", date: "2026-12-15", time: "09:00" }, { id: "4", title: "Planejamento de janeiro", date: "2026-12-17", time: "15:00" }] });
    case "C55":
      return /* @__PURE__ */ e(ta, { columns: [{ id: "todo", title: "A fazer" }, { id: "doing", title: "Em andamento", limit: 4 }, { id: "done", title: "Concluído" }], cards: [{ id: "1", columnId: "todo", title: "Preparar campanha de janeiro", description: "Revisar os segmentos e definir a comunicação.", tag: "Marketing", assignee: "Marina Costa" }, { id: "2", columnId: "todo", title: "Importar novos contatos", tag: "Dados", assignee: "Lucas Martins" }, { id: "3", columnId: "doing", title: "Revisar a página de preços", description: "Atualizar benefícios e perguntas frequentes.", tag: "Produto", assignee: "Beatriz Santos" }, { id: "4", columnId: "done", title: "Organizar a biblioteca", tag: "Conteúdo", assignee: "Gabriel Almeida" }] });
    case "C56":
      return /* @__PURE__ */ e(na, { value: { id: "cnt_demo_01", name: "Marina Costa", active: !0, score: 87, organization: { id: "org_aurora", name: "Estúdio Aurora", plan: "Profissional" }, tags: ["cliente", "newsletter"], lastActivity: null, events: [{ type: "created", date: "2026-12-12" }, { type: "email_opened", date: "2026-12-12" }] } });
    case "C57":
      return /* @__PURE__ */ e(ia, { title: "contacts.tsx", language: "typescript", code: `import { DataTable, Badge } from "@thamiel/ui-lite";

const columns = [
  { key: "name", label: "Nome" },
  { key: "email", label: "E-mail" },
  { key: "status", label: "Status" },
];

export function Contacts({ data }) {
  return <DataTable columns={columns} data={data} />;
}` });
    case "C58":
      return /* @__PURE__ */ a("div", { style: F, children: [
        /* @__PURE__ */ e(xe, { src: Y("Feito para criar.", "Consistência em cada detalhe."), alt: "Composição de uma interface com navegação, métricas e gráfico", caption: "Composição de produto própria. Proporção e recorte configuráveis." }),
        /* @__PURE__ */ e("div", { style: { maxWidth: 260 }, children: /* @__PURE__ */ e(xe, { alt: "Fallback para imagem indisponível", aspectRatio: "4/3" }) })
      ] });
    case "C59":
      return /* @__PURE__ */ e(oa, { label: "Aplicações da biblioteca", slides: [{ src: Y("Feito para criar.", "Consistência em cada detalhe."), alt: "Interface com métricas", caption: "1. Organize os dados com clareza." }, { src: Y("Sua identidade.", "Troque o tema, preserve a base.", "#C7D2FE"), alt: "Interface em uma paleta índigo", caption: "2. Adapte a identidade em um só lugar." }, { src: Y("Mais possibilidades.", "Uma biblioteca que cresce junto.", "#FECDC5"), alt: "Interface em uma paleta coral", caption: "3. Construa novos produtos com as mesmas peças." }] });
    case "C60":
      return /* @__PURE__ */ e(aa, { src: "/demo-video.webm", tracks: [{ src: "/demo-captions.vtt", label: "Português", srcLang: "pt-BR" }], caption: "Vídeo sintético de demonstração. Use os controles para reproduzir, pausar e navegar." });
    case "C61":
      return /* @__PURE__ */ e(ea, { src: "/demo-audio.wav", title: "Áudio de demonstração", transcript: "Sons sintetizados para testar reprodução, pausa, progresso e volume. Este arquivo não contém fala." });
    case "C62":
      return /* @__PURE__ */ e(Ze, { src: "/demo.pdf", title: "Relatório demonstrativo · 50 páginas" });
    case "C63":
      return /* @__PURE__ */ e(Xe, {});
    case "C64":
      return /* @__PURE__ */ e(Ye, { before: `{
  "theme": "citrus",
  "density": "comfortable",
  "pageSize": 10,
  "notifications": false
}`, after: `{
  "theme": "oceano",
  "density": "compact",
  "pageSize": 25,
  "notifications": true
}` });
    case "C65":
      return /* @__PURE__ */ e(ga, {});
    case "C66":
      return /* @__PURE__ */ e(We, {});
    case "C67":
      return /* @__PURE__ */ e(Ke, { left: /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("strong", { children: "Biblioteca" }),
        /* @__PURE__ */ e(ze, { items: [{ id: "1", title: "Componentes", icon: /* @__PURE__ */ e(W, { size: 17 }) }, { id: "2", title: "Blocos de site", icon: /* @__PURE__ */ e(W, { size: 17 }) }, { id: "3", title: "Modelos", icon: /* @__PURE__ */ e(W, { size: 17 }) }] })
      ] }), right: /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e(Ge, { name: "files", size: 140 }),
        /* @__PURE__ */ e("h3", { children: "Encontre o espaço certo." }),
        /* @__PURE__ */ e("p", { style: { color: "var(--th-muted)", lineHeight: 1.7, fontSize: 13 }, children: "Arraste o divisor ou use as setas do teclado. Os limites protegem a legibilidade dos dois painéis." }),
        /* @__PURE__ */ e("p", { style: { fontSize: 12, color: "var(--th-muted)" }, children: "Home: largura mínima · End: largura máxima" })
      ] }) });
    case "C68":
      return /* @__PURE__ */ e(Qe, {});
    case "C69":
      return /* @__PURE__ */ e(Ca, {});
    case "C70":
      return /* @__PURE__ */ e(Je, {});
    default:
      return /* @__PURE__ */ a("div", { role: "status", children: [
        "Demonstração não encontrada para ",
        c,
        "."
      ] });
  }
}
export {
  Aa as AdvancedDemo,
  Sa as CoreDemo,
  Da as MarketingDemo,
  Va as PatternDemo,
  Oa as TemplateDemo
};
