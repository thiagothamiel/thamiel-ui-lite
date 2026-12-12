# API dos componentes essenciais

Implementação: [core.tsx](../packages/ui/src/core.tsx). Estilos: [core.css](../packages/ui/src/core.css). Exemplos executáveis: [core-demos.tsx](../packages/ui/src/core-demos.tsx), exportação `CoreDemo({ id })`. Exemplos TSX completos para copiar: [core-snippets.ts](../packages/ui/src/core-snippets.ts), exportação `coreSnippets`, com C01 a C46 e C50.

Este arquivo descreve a implementação atual. As propriedades abaixo são reais. As propriedades opcionais aparecem com `?`. Exemplos pressupõem que os componentes foram importados e que os estados e callbacks mencionados pertencem ao consumidor.

## Convenções compartilhadas

1. `Tone`: `neutral`, `success`, `warning`, `danger`, `brand`, `info`.
2. Componentes controlados recebem `value` e callback. Quando aceitam `defaultValue`, podem manter estado interno. Não misture os dois modos durante a montagem.
3. `TextField`, `TextArea`, `Select`, `Button`, `Card`, `Link`, `Typography` e `Form` aceitam as propriedades HTML indicadas em seus tipos.
4. Todos os botões têm `type="button"` por padrão. Use `type="submit"` para enviar um formulário.
5. Cores vêm de tokens `--th-*`. Os portais recebem os atributos do tema e uma cópia dos tokens herdados do ponto de origem. Não é necessário aplicar um reset global.
6. A biblioteca não faz requisições, autenticação, envios de mensagens ou persistência de negócio. O consumidor implementa os callbacks.
7. Componentes sem um atributo `name` não entram automaticamente em `FormData`. Combine o estado controlado ou campos ocultos quando precisar enviá-los com um formulário.

## C01 a C08: elementos essenciais

| ID e exportação | Propriedades e uso real |
| --- | --- |
| C01 `Typography` | `as?`: h1, h2, h3, h4, p, span, label ou code. `variant?`: display, h1, h2, h3, body, small, caption, label ou code. O padrão é `p` com `body`. Exemplo: `<Typography as="h1" variant="display">Boas ideias.</Typography>`. O nível semântico e o tamanho visual são independentes. |
| C02 `Icon` | `name: string`, `size? = 20`, `label?`, propriedades SVG. Exemplo: `<Icon name="arrow-right" size={18} />`. Nomes camelCase e kebab-case são normalizados. O mapa é explícito, não contém todos os ícones Lucide. Nomes desconhecidos usam o ícone de ajuda. Sem `label`, o SVG é decorativo. |
| C03 `Button` | Propriedades nativas de botão. `variant?`: primary, secondary, ghost ou danger. `size?`: sm, md ou lg. `loading?`, `icon?: ReactNode`. Exemplo: `<Button loading={saving} onClick={save}>Salvar</Button>`. Loading desabilita a ação e aplica `aria-busy`. `ButtonGroup({children,label?,className?})` agrupa ações; combinar `ButtonGroup` e `Menu` produz ação dividida. |
| C04 `Link` | Propriedades nativas de âncora, `external?`, `disabled?`. Exemplo: `<Link href="/contatos">Contatos</Link>`. `external` abre outra aba com `noopener noreferrer`; `disabled` remove o destino. O consumidor escolhe o roteador e pode compor seu próprio link de navegação. |
| C05 `Badge` | `children`, `tone?`, `dot?`, `className?`. Exemplo: `<Badge tone="success" dot>Ativo</Badge>`. Exibe status ou classificação; não é controle interativo. |
| C06 `Avatar` | `name`, `src?`, `size?`: sm, md, lg ou número em pixels. Imagens com erro voltam às iniciais. Exemplo: `<Avatar name="Ana Oliveira" size="lg" />`. `AvatarGroup({people:[{name,src?}],max?=4})` mostra pessoas e o excedente. |
| C07 `Card` | Propriedades de `div`, `selected?`. Exemplo: `<Card selected={selected}>...</Card>`. A seleção é visual; inserir um botão, rádio ou checkbox para dar comportamento à composição. Não transforma toda a superfície em botão implicitamente. |
| C08 `Divider` | `label?`, `vertical?`. Exemplos: `<Divider label="ou continue com" />`, `<Divider vertical />`. Um divisor vertical precisa de um contêiner com altura ou alinhamento adequado. |

Ícones comuns: `home`, `house`, `mail`, `users`, `user-plus`, `message-circle`, `calendar-days`, `folder`, `file-text`, `search`, `filter`, `settings`, `check`, `check-circle`, `arrow-right`, `arrow-up-right`, `plus`, `x`, `trash`, `copy`, `download`, `upload`, `workflow`, `plug`, `database`, `braces`, `table-2`, `panel-left`, `activity`, `chart-no-axes-combined`, `lock`, `shield`, `map-pin`, `cookie`, `shopping-bag`, `book-open`. A lista completa está em `iconMap`.

## C09 a C16: navegação

| ID e exportação | Propriedades e exemplo |
| --- | --- |
| C09 `Breadcrumb` | `items: {label,href?,onClick?}[]`, `maxItems? = 5`. O último item é a página atual. Exemplo: `<Breadcrumb items={[{label:'Contatos',href:'/contatos'},{label:'Ana Oliveira'}]} />`. Caminhos longos podem ser expandidos; um item sem destino é texto. |
| C10 `Tabs` | `items: {value,label,content?,icon?,count?,disabled?}[]`, `value?`, `defaultValue?`, `onValueChange?`, `label?`, `className?`. Exemplo: `<Tabs value={tab} onValueChange={setTab} items={tabs} />`. Se o item não tem `content`, o consumidor renderiza os painéis. Radix gerencia foco e setas. |
| C11 `SegmentedControl` | `options: {value,label,icon?,disabled?}[]`, `value?`, `defaultValue?`, `onValueChange?`, `label?`. Exemplo: `<SegmentedControl label="Formato" value={view} onValueChange={setView} options={[{value:'list',label:'Lista'},{value:'grid',label:'Grade'}]} />`. Semântica de grupo de opções exclusivas, com setas e foco móvel. |
| C12 `Pagination` | `page`, `total`, `pageSize? = 10`, `onPageChange`, `onPageSizeChange?`, `pageSizes? = [10,25,50]`. Exemplo: `<Pagination page={page} total={127} pageSize={10} onPageChange={setPage} />`. Página começa em 1. O componente não recorta os dados: o consumidor faz `slice` ou consulta a API. O tamanho de página reinicia a página em 1. |
| C13 `Menu` | `trigger?`, `items: MenuItem[]`, `label?`, `context?`. Item: `{label,value?,onSelect?,icon?,shortcut?,disabled?,danger?,separator?,children?}`. Exemplo: `<Menu trigger={<Button>Opções</Button>} items={[{label:'Editar',onSelect:edit},{label:'Excluir',danger:true,onSelect:remove}]} />`. Submenus usam `children`. `shortcut` é indicação visual; não registra atalho. `context` abre pelo botão direito ou Shift+F10 e usa o mesmo ponto de ancoragem do trigger. |
| C14 `CommandPalette` | `open`, `onOpenChange`, `items: {id,label,group?,shortcut?,icon?,onSelect?}[]`, `placeholder?`. Exemplo: `<CommandPalette open={open} onOpenChange={setOpen} items={commands} />`. Pesquisa local em título e grupo, setas, Enter e Esc. O consumidor registra o atalho global. A demonstração registra Ctrl/⌘+K somente enquanto C14 está montado. |
| C15 `Stepper` | `steps: {title,description?,error?}[]`, `current? = 0`, `onStepChange?`. Exemplo: `<Stepper current={step} onStepChange={setStep} steps={[{title:'Dados'},{title:'Revisão'}]} />`. Índices começam em zero. Não valida nem bloqueia a navegação por regras de negócio; sem callback, as etapas são informativas. |
| C16 `TreeView` | `nodes: TreeNode[]`, `value?`, `defaultValue?`, `onValueChange?`, `defaultExpanded?: string[]`, `label?`. Nó: `{id,label,children?,icon?}`. Exemplo: `<TreeView nodes={[{id:'docs',label:'Documentos',children:[{id:'guia',label:'Guia.pdf'}]}]} defaultExpanded={['docs']} />`. Seleção única, árvore carregada em memória, setas, Home, End, Enter e espaço. Não inclui arraste, busca, carregamento remoto, virtualização ou seleção múltipla. IDs precisam ser únicos. |

## C17 a C25: formulários

### C17 `Form`

`FormProps` combina propriedades nativas de formulário com `onSubmit(values,event)` e `validate?(values) => Record<string,string>`.

```tsx
<Form
  validate={values => String(values.name ?? '').trim().length < 3
    ? { name: 'Informe pelo menos três caracteres.' }
    : {}}
  onSubmit={values => saveContact(values)}
>
  <TextField label="Nome" name="name" required />
  <TextField label="E-mail" name="email" type="email" required />
  <Button type="submit">Salvar contato</Button>
</Form>
```

O componente impede a navegação nativa, executa `checkValidity`, monta um resumo em português e foca o primeiro campo inválido. As mensagens de `validate` usam como chave o `name` do campo. `onSubmit` só é chamado sem erros.

`FormValues` é `Record<string, FormDataEntryValue | FormDataEntryValue[]>`. Nomes repetidos retornam um array; um único valor continua sendo string ou `File`. Campos sem nome, desabilitados ou checkboxes desmarcados seguem as regras de `FormData` e não são enviados. Para erro junto a um campo, controlar `error` no `TextField`, `TextArea` ou `Select`.

Validação assíncrona, estado de envio, tratamento de erro de rede, resolução de schemas e persistência pertencem ao consumidor. As máscaras não substituem validação.

| ID e exportação | Propriedades e exemplo |
| --- | --- |
| C18 `TextField` | Propriedades de `input` com ref, `label?`, `hint?`, `error?`, `icon?`, `trailing?`, `mask?`. Exemplo: `<TextField label="CPF" name="cpf" mask="cpf" inputMode="numeric" />`. `mask`: cpf, cnpj, phone, currency ou função `(value)=>string`. `type="password"` inclui mostrar/ocultar. Erro associa `aria-invalid` e descrição. |
| C19 `TextArea` | Propriedades de `textarea` com ref, `label?`, `hint?`, `error?`, `showCount?`, `autoGrow?`. Exemplo: `<TextArea label="Mensagem" maxLength={280} showCount autoGrow />`. AutoGrow acompanha a digitação até 320 px; continua rolável. Conteúdo inicialmente controlado não é medido antes da primeira edição. |
| C20 `NumberInput` | `label?`, `value?`, `defaultValue?=0`, `onValueChange?`, `min?=0`, `max?=Infinity`, `step?=1`, `disabled?`, `name?`, `hint?`. Exemplo: `<NumberInput label="Desconto" defaultValue={7.5} step={0.5} max={100} />`. Limita o valor e oferece botões de incremento. Não é campo monetário. Campo apagado torna-se zero, limitado por `min`. |
| C21 `Select` | Propriedades de `select` com ref, `label?`, `hint?`, `error?`, `placeholder?`, `options: {label,value,disabled?,group?}[]`. Exemplo: `<Select label="Canal" options={channels} value={channel} onChange={e=>setChannel(e.target.value)} />`. `onChange` recebe o evento nativo, não o valor direto. Grupos usam `optgroup`; o popup pertence ao navegador. |
| C22 `Combobox` | `options`, `label?`, `placeholder?`, `multiple?`, `value?`, `defaultValue?`, `onValueChange?`, `loading?`, `disabled?`, `onSearchChange?`. Valor é string ou string[]. Exemplo: `<Combobox multiple options={people} value={selected} onValueChange={next=>setSelected(Array.isArray(next)?next:[next])} />`. Busca local por nome. Para busca remota, o consumidor atualiza `options` e `loading`; não há debounce, cancelamento ou requisição embutidos. |
| C23 `Checkbox` | Propriedades nativas de input, exceto type, com `label`, `description?`, `indeterminate?`. Exemplo: `<Checkbox label="Selecionar todos" indeterminate checked={all} onChange={e=>setAll(e.target.checked)} />`. Estado parcial aplica a propriedade DOM `indeterminate` e semântica mixed. |
| C24 `RadioGroup` | `label`, `options: {value,label,description?,disabled?}[]`, `value?`, `defaultValue?`, `onValueChange?`, `cards?`, `name?`. Exemplo: `<RadioGroup label="Campanha" cards options={types} defaultValue="regular" />`. Radios nativos compartilham nome gerado quando `name` é omitido. |
| C25 `Switch` | `label`, `description?`, `checked?`, `defaultChecked?=false`, `onCheckedChange?`, `disabled?`, `name?`. Exemplo: `<Switch label="Receber resumo" checked={enabled} onCheckedChange={setEnabled} />`. `name` cria campo oculto com `"true"` ou `"false"`. O controle usa `role="switch"` e descrição associada. |

### Limites das máscaras

CPF, CNPJ e telefone formatam dígitos durante `onChange`. Não verificam dígitos de controle, país, existência do documento ou validade de uma linha telefônica. Telefone cobre até 11 dígitos brasileiros. Moeda interpreta dígitos como centavos e formata em BRL, sem valores negativos. Valor/defaultValue inicial deve chegar formatado se essa apresentação for necessária antes de digitar. Use input de texto, não `type="number"`, para uma máscara que contenha pontuação.

## C26 a C35: entrada especializada

| ID e exportação | Propriedades e exemplo |
| --- | --- |
| C26 `Slider` | `label`, `value?`, `defaultValue?=50`, `onValueChange?`, `min?=0`, `max?=100`, `step?=1`, `marks?:number[]`, `disabled?`, `formatValue?`. Valor aceita número ou tupla `[mínimo,máximo]`. Exemplo: `<Slider label="Faixa" defaultValue={[200,800]} min={0} max={1000} step={50} />`. O intervalo usa dois controles nativos, com limites de cruzamento e nomes individuais; não é uma trilha customizada de dois cursores. |
| C27 `DatePicker` | `label?`, `value?`, `defaultValue?`, `onValueChange?`, `range?`, `endValue?`, `onEndValueChange?`, `min?`, `max?`, `disabled?`, `includeTime?`. Exemplo: `<DatePicker label="Período" range value={start} onValueChange={setStart} endValue={end} onEndValueChange={setEnd} />`. Usa input date/datetime-local; valores são strings ISO locais. O intervalo oferece dois campos e ajusta fim anterior ao novo início. |
| C28 `TimePicker` | `label?`, `value?`, `defaultValue?`, `onValueChange?`, `timezone?`, `min?`, `max?`, `step?=60`, `disabled?`. Exemplo: `<TimePicker label="Envio" defaultValue="09:30" timezone="America/Sao_Paulo" />`. Usa input time. `step` é medido em segundos. O fuso é rótulo informativo; não faz conversão de instantes. |
| C29 `TagInput` | `label?`, `value?`, `defaultValue?=[]`, `onValueChange?`, `suggestions?=[]`, `validate?(value)=>string ou undefined`, `max?=20`, `placeholder?`. Exemplo: `<TagInput defaultValue={['Clientes ativos']} max={6} validate={tag=>tag.length<3?'Use três caracteres.':undefined} />`. Enter/vírgula adicionam; Backspace vazio remove o último; nomes repetidos são rejeitados sem distinguir caixa. Sugestões usam datalist nativo. |
| C30 `FileUpload` | `label?`, `files?:File[]`, `onFilesChange?`, `multiple?=true`, `accept?`, `maxSizeMB?=10`, `maxFiles?=10`, `disabled?`. Exemplo: `<FileUpload accept="image/*,.pdf" maxSizeMB={5} onFilesChange={setFiles} />`. Suporta seleção, drop, limite, erro, remoção e miniatura de imagem. Não envia arquivos nem declara progresso de rede. Rejeição de formato é conveniência de interface, não segurança do servidor. |
| C31 `OTPInput` | `label?`, `length?=6`, `value?`, `defaultValue?`, `onValueChange?`, `onComplete?`, `disabled?`. Exemplo: `<OTPInput length={6} onComplete={verifyCode} />`. Apenas dígitos; colagem distribui posições; setas navegam e Backspace pode voltar. `onComplete` recebe o código quando todas as posições estão preenchidas. Não verifica códigos externamente. Valores intermediários podem conter espaços internos. |
| C32 `ColorPicker` | `label?`, `value?`, `defaultValue?='#6358de'`, `onValueChange?`, `swatches?:string[]`. Exemplo: `<ColorPicker value={color} onValueChange={setColor} />`. Aceita hexadecimal com seis dígitos, controle nativo e amostras. Calcula luminância e contraste do fundo com branco/preto, recomendando o par de maior contraste. Não valida a paleta inteira. |
| C33 `Rating` | `label?`, `value?`, `defaultValue?=0`, `onValueChange?`, `max?=5`, `readOnly?`. Exemplo: `<Rating label="Experiência" defaultValue={4} onValueChange={setRating} />`. Seleção inteira por clique ou setas, Home e End. Modo somente leitura usa descrição da nota. Não suporta meia estrela. |
| C34 `TransferList` | `options`, `value?:string[]`, `defaultValue?=[]`, `onValueChange?`, `labels?:[string,string]`. Exemplo: `<TransferList options={people} value={selected} onValueChange={setSelected} labels={['Equipe','Participantes']} />`. Pesquisas independentes, seleção de linhas, seleção em lote dos resultados e transferência pelos botões. `value` guarda o conteúdo do painel da direita. |
| C35 `InlineEdit` | `value:string`, `onSave(value):void ou Promise<void>`, `label?`, `validate?(value)=>string ou undefined`. Exemplo: `<InlineEdit value={name} onSave={setName} validate={name=>name.trim()?undefined:'Informe um nome.'} />`. Enter salva, Esc cancela; aguarda promessa, apresenta falha e retorna foco ao trigger. Valor confirmado continua sob controle do consumidor. |

### Data e hora: capacidade atual

DatePicker e TimePicker preservam a experiência nativa de cada navegador e sistema operacional. O calendário visual, formato apresentado e navegação do popup podem variar. `min` e `max` são atributos nativos de restrição; o consumidor deve verificar as regras no envio, inclusive valores digitados manualmente.

Não há seletor gráfico próprio com múltiplos meses, feriados, dias indisponíveis arbitrários, presets de período ou conversão de fuso. Para uma agenda de eventos, usar `Calendar` C54. Uma string datetime-local representa uma data e hora locais, não um instante UTC.

## C36 a C46: feedback e sobreposições

| ID e exportação | Propriedades e exemplo |
| --- | --- |
| C36 `Alert` | `title?`, `children?`, `tone?='info'`, `action?`, `onClose?`, `className?`. Exemplo: `<Alert title="Tudo pronto" tone="success">Seus dados foram salvos.</Alert>`. Danger usa `role="alert"`; demais tons usam status. O consumidor remove o aviso após `onClose`. |
| C37 `Toast` | `open`, `onOpenChange`, `title`, `description?`, `tone?='success'`, `duration?=5000`, `action?:{label,onClick}`. Exemplo: `<Toast open={open} onOpenChange={setOpen} title="Salvo" action={{label:'Desfazer',onClick:undo}} />`. Tempo em milissegundos; zero mantém aberto. Foco ou ponteiro pausam o tempo restante. `ToastProvider` e `useToast()` oferecem um slot de notificação; não há fila ou empilhamento automático. |
| C38 `Tooltip` | `children`, `content`, `side?='top'`. Exemplo: `<Tooltip content="Copiar identificador"><Button aria-label="Copiar" icon={<Icon name="copy" />} /></Tooltip>`. O filho precisa ser um elemento que aceite ref e eventos. Abre por foco ou ponteiro; conteúdo deve ser curto e não interativo. |
| C39 `Popover` | `trigger`, `children`, `title?`, `open?`, `onOpenChange?`, `align?='start'`. Exemplo: `<Popover title="Filtros" trigger={<Button>Filtrar</Button>}><Select ... /></Popover>`. Trigger precisa aceitar ref/eventos. Conteúdo interativo, fechamento externo e Esc via Radix. Sem título, usa nome acessível genérico. |
| C40 `Dialog` | `open`, `onOpenChange`, `title`, `description?`, `children?`, `footer?`, `className?`. Exemplo: `<Dialog open={open} onOpenChange={setOpen} title="Nova lista" description="Organize seus contatos." footer={<Button onClick={save}>Salvar</Button>}><TextField label="Nome" /></Dialog>`. Foco contido, Esc, fechamento por fundo e botão, título/descrição associados e retorno ao elemento anteriormente ativo. |
| C41 `Drawer` | Mesma API de `Dialog`. Painel lateral direito, largura máxima de 460 px e conteúdo rolável. Exemplo: `<Drawer open={open} onOpenChange={setOpen} title="Detalhes">...</Drawer>`. Não oferece posição esquerda/superior/inferior na API atual. |
| C42 `Progress` | `value?:number`, `label?`, `tone?='brand'`, `showValue?=true`. Exemplo: `<Progress label="Importação" value={64} />`. Valor é limitado a 0–100. Sem `value`, usa estado indeterminado. Falha é representada com `tone="danger"` e texto do consumidor; não executa tarefas. |
| C43 `Spinner` | `size?=20`, `label?='Carregando'`. Exemplo: `<Spinner size={24} label="Carregando relatório" />`. Usa status acessível; movimento é desativado por preferência reduzida. |
| C44 `Skeleton` | `width?='100%'`, `height?=16`, `circle?`, `className?`. Exemplo: `<Skeleton width={40} height={40} circle />`. Elemento decorativo com `aria-hidden`; o contêiner da operação deve comunicar o carregamento. |
| C45 `EmptyState` | `title`, `description?`, `icon?`, `action?`, `compact?`, `className?`. Exemplo: `<EmptyState title="Nenhum contato" description="Comece pela primeira lista." action={<Button onClick={create}>Criar lista</Button>} />`. Serve para primeiro uso, busca vazia, erro ou permissão conforme textos, ícone e ação fornecidos. Não detecta o estado de negócio. |
| C46 `GuidedTour` | `steps:{target,title,description}[]`, `open`, `onOpenChange`, `onComplete?`. Target é um seletor CSS válido. Exemplo: `<GuidedTour open={open} onOpenChange={setOpen} steps={[{target:'#contacts',title:'Seus contatos',description:'Organize as pessoas aqui.'}]} />`. Destaca o alvo, rola até ele e mostra um diálogo com voltar, avançar e encerrar. Ao encerrar, mantém a etapa enquanto montado; ao concluir, reinicia. |

### Limites das sobreposições

Dialog e Drawer fecham por Esc ou interação no fundo. Não há propriedade pública de impedir fechamento enquanto existe uma edição pendente; o consumidor pode controlar o estado com cuidado, mas uma política formal de bloqueio deve ser acrescentada ao contrato antes de depender dela.

GuidedTour usa um diálogo no canto inferior direito e destaque visual do alvo. Não calcula um balão posicionado ao lado de cada elemento. Não persiste progresso entre recarregamentos, não muda de rota e não espera que alvos remotos apareçam. Um seletor válido sem alvo mantém a explicação, mas não mostra destaque. Evite alvos dentro de contêineres com clipping ou camadas próprias sem revisar a composição.

Portais preservam o tema por `useThemeAttributes()` e tokens computados do ponto de origem. A ponte observa alterações de classe, estilo e atributos do tema nos ancestrais. Fontes do consumidor devem estar carregadas no documento.

## C50 `Accordion`, implementação compartilhada

O Accordion pertence ao grupo de dados, mas sua implementação fica no core para compartilhar Radix e os estilos de sobreposições e controles.

Propriedades: `items:{id,title,content,disabled?}[]`, `multiple?=false`, `defaultValue?:string ou string[]`, `value?:string ou string[]`, `onValueChange?(value)`.

```tsx
<Accordion
  multiple
  value={expanded}
  onValueChange={next => setExpanded(Array.isArray(next) ? next : [next])}
  items={[
    { id: 'dados', title: 'Como os dados são usados?', content: <p>Conteúdo.</p> },
    { id: 'acesso', title: 'Quem pode acessar?', content: <p>Conteúdo.</p> },
  ]}
/>
```

Modo simples permite recolher o item atual. Modo múltiplo permite vários abertos. Radix fornece semântica, teclado e estado de expansão. Não há carregamento assíncrono embutido.

## Exemplo de composição com estado real

```tsx
function ContactEditor() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Ana Oliveira');
  const [draft, setDraft] = useState(name);
  const [notice, setNotice] = useState(false);

  return <>
    <Card>
      <Avatar name={name} />
      <Typography as="h2" variant="h3">{name}</Typography>
      <Button onClick={() => { setDraft(name); setOpen(true); }}>Editar</Button>
    </Card>
    <Dialog open={open} onOpenChange={setOpen} title="Editar contato"
      footer={<Button disabled={!draft.trim()} onClick={() => {
        setName(draft); setOpen(false); setNotice(true);
      }}>Salvar</Button>}>
      <TextField label="Nome" value={draft} onChange={e => setDraft(e.target.value)} />
    </Dialog>
    <Toast open={notice} onOpenChange={setNotice} title="Contato atualizado" />
  </>;
}
```

O exemplo altera apenas estado local. Para um produto real, ligar o salvamento à API, tratar falha e controle de concorrência antes de mostrar confirmação.
