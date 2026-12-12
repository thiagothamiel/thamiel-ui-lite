# API dos componentes de dados, mídia e ferramentas

Biblioteca: Thamiel UI Lite. Referência da implementação em `packages/ui/src/advanced.tsx`.

Todos os componentes usam tokens `--th-*` e classes com prefixo `th-`. PDF, canvas e editores carregam seus módulos especializados sob demanda. Dados demonstrativos são locais e fictícios. Os componentes recebem dados por propriedades e devolvem alterações por callbacks; persistência, autenticação e serviços externos pertencem ao produto consumidor.

## Dados e organização

| Família | Propriedades principais | Comportamento implementado e limites |
| --- | --- | --- |
| C47 DataTable | `data: T[]`, `columns: DataColumn<T>[]`, `title?`, `searchable?`, `pageSize?`, `onRowClick?`, `onSelectionChange?`, `onDataChange?`, `editable?`, `actions?`, `emptyMessage?` | Busca local, filtro por campo e conteúdo, ordenação numérica ou textual, seleção por página, exportação CSV total ou da seleção, visibilidade e fixação de coluna, paginação e edição opcional. Cada registro precisa de `id: string`. `render` recebe o registro inteiro. Edição mantém números como números. Dados de servidor e virtualização de grandes conjuntos exigem adaptador específico; não há paginação remota nesta API. |
| C48 DescriptionList | `items: {label, value: ReactNode}[]`, `columns?: 1 \| 2 \| 3` | Metadados em colunas; empilha no celular. |
| C49 List | `items: ListItem[]`, `selectable?`, `onSelect?`, `onAction?`, `actionLabel?`, `maxHeight?` | Agrupamento, seleção, ação por item e área com rolagem opcional. Não implementa virtualização. |
| C50 Accordion | Exportado pelo módulo core | A demonstração usa a mesma implementação do core. |
| C51 Timeline | `items: {id, title, description?, time?, status?, icon?}[]` | Histórico vertical; status `success`, `warning`, `danger` ou `neutral`. Horários são textos fornecidos pelo consumidor. |
| C52 Metric | `label`, `value: ReactNode`, `change?`, `trend?: number[] \| 'up' \| 'down' \| 'flat'`, `description?`, `sentiment?` | Indicador, variação e gráfico compacto quando `trend` recebe valores. `sentiment` separa direção de efeito positivo ou negativo; por exemplo, menor tempo de resposta pode ser positivo. |
| C53 Chart | `type?`, `data: {label, value, secondary?}[]`, `title?`, `height?`, `series?` | Linha, área, barras, empilhado, rosca e distribuição horizontal; tabela alternativa, legenda e valor por foco/ponteiro. Os exemplos e a escala atual são destinados a valores não negativos. A segunda série aparece em linha/área/empilhado. Não inclui zoom, séries ilimitadas, eixos múltiplos nem renderização de milhões de pontos. |
| C54 Calendar | `events?: CalendarEvent[]`, `onChange?`, `initialDate?` | Mês, semana e agenda; criação, edição e exclusão locais. Evento: `id`, `title`, `date`, `time?`, `endDate?`, `endTime?`, `color?`. Datas em `YYYY-MM-DD` e horários em `HH:mm`. Valida término anterior ao início e mostra eventos que atravessam dias. Não inclui recorrência, sincronização externa, cálculo de fuso ou arraste para reagendar. |
| C55 Kanban | `columns?: {id,title,limit?}[]`, `cards?: KanbanCard[]`, `onChange?` | Arraste entre colunas, alternativa por seletor acessível, limite por coluna, criação, edição de título e exclusão. Card: `id`, `columnId`, `title`, `description?`, `tag?`, `assignee?`. Reordenação manual dentro da mesma coluna não faz parte da versão atual. |
| C56 JSONViewer | `value`, `title?` | Árvore expansível, busca por chave/valor e cópia. Espera valores JSON serializáveis, sem referências circulares. |
| C57 CodeBlock | `code`, `language?`, `title?`, `wrap?` | Exibição, destaque lexical simples, quebra de linhas e cópia. Não valida nem executa código. |

### Exemplo de DataTable

```tsx
<DataTable
  title="Contatos"
  data={contacts}
  columns={[
    { key: 'name', label: 'Nome' },
    { key: 'email', label: 'E-mail' },
    { key: 'status', label: 'Status', render: row => <Badge>{row.status}</Badge> },
  ]}
  pageSize={10}
  onRowClick={contact => openContact(contact.id)}
  onSelectionChange={ids => setSelectedIds(ids)}
/>
```

`DataColumn<T>` aceita `key`, `label`, `render?: (row: T) => ReactNode`, `sortable?` e `width?`. Campos com renderer próprio não entram no editor genérico de células. CSV usa os valores originais, codificação UTF-8 com BOM e separador ponto e vírgula. Valores que poderiam iniciar fórmulas recebem prefixo de texto.

## Conteúdo e mídia

| Família | Propriedades principais | Comportamento implementado e limites |
| --- | --- | --- |
| C58 Image | Propriedades nativas de `img`, `caption?`, `aspectRatio?` | Carregamento nativo sob demanda, recorte, proporção, legenda e fallback. Imagens fotográficas não são recoloridas pelo tema. |
| C59 Carousel | `slides?: {src,alt,caption?}[]`, `children?`, `label?` | Avançar, voltar, indicadores, setas do teclado e anúncio da mudança. Sem reprodução automática. |
| C60 VideoPlayer | `src?`, `poster?`, `caption?`, `tracks?: {src,label,srcLang}[]` | Controles nativos, legendas fornecidas e download. Compatibilidade de formatos depende do navegador. O produto deve fornecer arquivo acessível e legendas apropriadas. |
| C61 AudioPlayer | `src?`, `title?`, `transcript?` | Controles nativos de reprodução, progresso e volume; transcrição opcional. O fixture é som sintético, sem fala. |
| C62 PDFViewer | `src?`, `title?`, `initialPage?`, `workerSrc?` | PDF.js: renderização real, página anterior/próxima, entrada de página, zoom de 40% a 240%, rotação, download, falha com tentativa e texto extraído por página. O fixture tem 50 páginas. PDFs remotos precisam permitir acesso pela origem da aplicação. Não há edição, assinatura, anotação ou OCR. Documentos com senha não têm fluxo de senha nesta versão. |
| C63 RichTextEditor | `value?`, `onChange?`, `placeholder?`, `label?` | Tiptap: parágrafos, títulos 2 e 3, negrito, itálico, sublinhado, listas, citação, código, divisor, links, desfazer/refazer e exportação HTML. Não inclui colaboração simultânea, tabelas avançadas ou upload de mídia. |
| C64 DiffViewer | `before`, `after`, `mode?: 'split' \| 'unified'` | Comparação de texto em dois modos, com sinais de adição/remoção. A implementação inicial compara posições de linha; não é uma ferramenta de merge nem um algoritmo completo de alinhamento de arquivos. |

O worker do PDF é importado como ativo por `pdfjs-dist/build/pdf.worker.min.mjs?url`. O showcase Vite o empacota. A propriedade `workerSrc` permite ajustar a URL em runtime, mas não remove esse import estático. Outro bundler precisa resolver ou transformar o import de ativo durante o build. Neste marco, a integração prevista para verificação é o consumidor Vite; Next.js permanece um exemplo sem compatibilidade de produção validada, inclusive para o worker do PDF.

## Ferramentas

| Família | Propriedades principais | Comportamento implementado e limites |
| --- | --- | --- |
| C65 FilterBuilder | `value?: FilterGroup`, `onChange?`, `fields?: FilterField[]`, `onApply?` | Regras e grupos E/OU, adição, remoção, validação, JSON e exportação. Interface permite até quatro níveis, contando a raiz. Operadores: `contains`, `equals`, `notEquals`, `greater`, `less`, `empty`. `evaluateFilter(group,row)` aplica a configuração localmente. Comparações maior/menor aceitam números e datas em formato ISO. Fusos e formatos locais precisam ser normalizados pelo consumidor. |
| C66 WorkflowCanvas | `value?: WorkflowData`, `onChange?` | XYFlow: nós, conexões, movimento, zoom, mapa, propriedades de nome/tipo, exclusão, conexão por controles acessíveis e importação/exportação de JSON. Tipos: entrada (`input`), etapa (`default`) e saída (`output`). Importa até 300 nós e 600 conexões em arquivo de até 2 MB. Valida IDs, posições, tipos, referências e duplicidade; remove propriedades de renderização não suportadas. O formato v1 importado preserva rótulos e posições; configurações de execução específicas de negócio não fazem parte do schema. Não executa automações. |
| C67 ResizablePanels | `left`, `right`, `initialSize?`, `minSize?`, `maxSize?` | Dois painéis horizontais; arraste, setas, Home/End e limites em porcentagem. Sem persistência automática de largura. |
| C68 FileExplorer | `items?: ExplorerItem[]`, `onChange?` | Pastas, caminho, grade/lista, busca, seleção, criação de pasta, importação local por arquivo/arraste, remoção e prévia de imagem, áudio, vídeo ou PDF. Arquivos importados usam Object URLs temporárias; o consumidor deve fornecer upload e armazenamento persistente. Excluir uma pasta remove também seus descendentes locais. |
| C69 CodeEditor | `value?`, `onChange?`, `language?`, `height?`, `readOnly?`, `label?` | CodeMirror: JSON, JavaScript, TypeScript, CSS e texto; linhas, busca, dobramento, atalhos, histórico, quebra e download. JSON tem validação e formatação. As outras linguagens têm apoio de edição e destaque, sem compilação, verificação de tipos ou execução. |
| C70 MarkdownEditor | `value?`, `onChange?`, `label?` | Edição, atalhos de formatação, prévia, modo dividido e exportação. A prévia usa Marked e DOMPurify; scripts, handlers HTML e URLs executáveis são removidos antes da renderização. O texto original é mantido para edição. |

### Tipos de arquivo

```ts
interface ExplorerItem {
  id: string;
  name: string;
  kind: 'folder' | 'image' | 'document' | 'video' | 'audio';
  parentId?: string | null;
  size?: number;
  modified?: string;
  url?: string;
}
```

### Schema de filtros

```ts
interface FilterRule {
  id: string;
  field: string;
  operator: 'contains' | 'equals' | 'notEquals' | 'greater' | 'less' | 'empty';
  value: string;
}
interface FilterGroup {
  id: string;
  condition: 'and' | 'or';
  rules: Array<FilterRule | FilterGroup>;
}
```

`FilterField` contém `key`, `label` e `type?: 'text' | 'number' | 'date'`. O tipo orienta a entrada. A avaliação reconhece datas ISO nas comparações de ordem; valores localizados como `12/12/2026` precisam ser normalizados pelo consumidor.

## Verificação realizada nesta etapa

Arquivo: `tests/advanced.test.tsx`.

1. Tabela: ordenação, paginação, busca e seleção dos registros visíveis.
2. Tabela: edição numérica e callback de alteração.
3. Kanban: limite de coluna e movimentação pelo seletor acessível.
4. Filtros: grupos aninhados, comparação numérica e valores vazios.
5. Filtros: impedimento de aplicação sem valor obrigatório.
6. Calendário: validação de início e término.
7. Calendário: criação e preservação local ao receber os mesmos dados iniciais.
8. Fluxo: importação v1 e remoção de propriedades externas ao contrato.
9. Fluxo: rejeição de referências inexistentes, IDs repetidos e versão desconhecida.
10. Markdown: preservação de formatação com remoção de scripts, handlers e URLs executáveis.

Esses testes verificam comportamento e contratos. Não substituem a revisão visual, os testes no navegador, a verificação de acessibilidade ou a validação em uma aplicação consumidora.
