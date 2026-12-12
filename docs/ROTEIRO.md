# Thamiel UI Lite

## Roteiro do design system e da biblioteca de layouts

**Data:** 12 de dezembro de 2026  
**Status:** roteiro aprovado para início do desenvolvimento  
**Nome de trabalho:** Thamiel UI Lite  
**Referência principal:** site público e plataforma Brevo  
**Objetivo:** criar uma base visual e funcional reutilizável para os sites, portais e plataformas de Thiago, com troca centralizada da identidade de cor.

Este documento registra a auditoria da referência, define o escopo proposto, a sequência de construção e os critérios de aceite. Nenhum componente do sistema foi implementado nesta etapa. A publicação no Git será uma etapa posterior.

## 1. Resultado pretendido

Entregar uma biblioteca real de componentes, blocos, padrões e modelos de páginas. O site de demonstração deverá importar essa mesma biblioteca. Assim, os exemplos aprovados visualmente serão as mesmas peças usadas nos projetos seguintes.

| Entrega | Escopo inicial proposto |
| --- | --- |
| Fundações | Tipografia, cores, espaçamento, grid, raios, bordas, elevação, movimento, densidade e acessibilidade |
| Componentes | 70 famílias, com variantes e estados aplicáveis |
| Blocos de sites | 25 composições de marketing e conteúdo |
| Padrões de plataforma | 25 composições para tarefas recorrentes |
| Modelos completos | 24 modelos de páginas e fluxos conectados |
| Temas | 10 paletas, cada uma com modo claro e escuro |
| Demonstração | Catálogo interativo, busca, documentação, exemplos e simulador de estados |
| Imagens | Direção própria, ilustrações reutilizáveis e composições de produto |
| Adoção | Starters, documentação, catálogo legível por agentes e regras de projeto |
| Manutenção | Versionamento, critérios de qualidade, changelog e guia de migração |

As contagens representam categorias diferentes. Um bloco usa componentes e um modelo usa blocos. Esses números não serão somados para anunciar centenas de componentes independentes. Tamanhos, cores e estados de um botão pertencem à mesma família.

### Compromisso de completude

A versão inicial só será considerada concluída quando todos os itens do catálogo acordado tiverem implementação, demonstração, documentação e verificação aplicável. Um item desenhado, mas sem comportamento ou integração reutilizável, permanece pendente.

Um catálogo literalmente infinito não tem condição de término. A proposta é uma v1 ampla e auditável, com uma arquitetura que permita acrescentar necessidades futuras sem reconstruir a base. O inventário deste documento é a referência de escopo para a construção. Novos requisitos serão registrados como revisão explícita, preservando o histórico do que foi combinado.

## 2. Auditoria da referência

### Método e alcance

Foram analisados o site público, a captura enviada por Thiago e as principais áreas disponíveis na conta demo autenticada. A inspeção incluiu navegação, abertura de menus e painéis, filtros temporários, um editor existente, prévia de formulário e uma conversa de demonstração. O acesso autenticado foi confirmado após a autorização do usuário.

Não foram enviados formulários de criação, campanhas, mensagens ou convites. Não foram salvas alterações de configuração, ativados serviços ou contratados recursos. A leitura de uma conversa pode atualizar seu estado de leitura na própria plataforma.

Algumas áreas mostraram somente introdução, estado vazio ou restrição de plano. Nesses casos, o registro abaixo delimita a evidência. Os componentes propostos para essas áreas serão desenvolvidos para Thamiel UI Lite, sem afirmar que seus comportamentos internos foram inspecionados na Brevo.

### Cobertura observada

| Área | O que foi observado | Alcance e limite |
| --- | --- | --- |
| Site público | Hero, navegação arredondada, chamadas, composições de interface e seções de recursos | Página inicial em desktop; não foi feita auditoria de todas as páginas públicas |
| Home da plataforma | Alertas, início orientado, progresso, calendário, consumo e atalhos | Dados e estados disponíveis na conta |
| Campanhas | Primeiro uso, seis canais, ilustrações e badges de plano | A conta não apresentou uma listagem de campanhas preenchida |
| Criação de campanha | Regular ou A/B, nome, contador, tags e pasta | Formulário inicial aberto e cancelado; editor de mensagem não criado |
| Criação de formulário | Escolha entre incorporado e pop-up, nome e ações | Tela inicial inspecionada; nenhuma criação confirmada |
| Listas de formulários | Inscrição, descadastro e atualização de perfil | Estados vazios e formulário padrão existente |
| Editor de formulário existente | Etapas, blocos, campos, propriedades, canvas e prévia mobile | Editor de atualização de perfil; conteúdo e configuração preservados |
| Biblioteca de conteúdo | Pastas, busca, filtro, ordenação, grade ou lista e estado vazio | Menu de adição e modal de importação por URL abertos; nenhum arquivo importado |
| Lista de contatos | Tabela, busca, vistas, seleção, filtros e paginação | Filtro de atributo aberto com condição e operadores And/Or; sem salvar alterações |
| Colunas da tabela | Drawer, seletor de atributos, linhas reordenáveis, cancelar e salvar | Painel inspecionado e cancelado |
| Detalhe de contato | Abas, preferências, atributos, métricas e histórico | A rota fornecida contact/index/1 é um detalhe, não a listagem |
| Histórico do contato | Categorias, busca de atividades, período, calendário e presets | Seletor de período aberto e fechado |
| Listas e segmentos | Busca, pastas, tabela com registros, ações por linha e paginação; segmentos vazios | Nenhuma lista ou segmento criado |
| Estatísticas | Período, métricas, ajuda, abas de canais e tabelas | Dados zerados e tabelas vazias; não comprova gráficos preenchidos |
| Templates | Cabeçalho, ações, aba e estado vazio | Nenhum template criado |
| Conversas | Lista, conversa Welcome Bot, cabeçalho, compositor e painel de contato | Conversa explicitamente demonstrativa; nenhuma mensagem ou nota enviada |
| Configurações | Rail de ícones, menu secundário, grupos, selects, radios e checkboxes | Preferências gerais vistas; nenhuma alteração salva |
| Usuários | Abas, consumo de assentos, busca, tabela de usuários e status | Inclusão de usuários condicionada ao plano; nenhum convite |
| Empresas | Lista, ações de importação e criação, filtros e estado vazio | Sem empresas cadastradas na tela observada |
| Negócios e tarefas | Apresentação comercial e início de configuração | Kanban e gestão de tarefas operacionais não estavam disponíveis sem ativação |
| Automações | Tela de introdução, ilustração e chamada para criar | Canvas e execução de automação não foram inspecionados |
| Transacional | Etapas de configuração e abas SMTP, API, Postfix e PHP | Nenhuma chave aberta ou envio de verificação realizado |
| Commerce | Catálogo de plataformas, cartões de instalação e orientações | Nenhuma loja conectada |
| Analytics | Apresentação de conversões e chamada de plano | Relatórios avançados indisponíveis no contexto observado |
| Meetings e Missions | Apresentação, recursos e ações de início | Nenhum módulo ativado |
| Landing pages | Explicação do recurso e solicitação de upgrade | Editor restrito ao plano, não inspecionado |

### Leitura do site público

O site observado combina um hero verde amplo, uma barra branca arredondada, títulos escuros, chamadas para ação escuras e composições com interfaces do produto. Há áreas brancas com bastante espaço, imagens ao lado de texto e ilustrações com contornos definidos e tons suaves.

O aprendizado é usar composição, tipografia e imagens de produto para construir personalidade. A paleta participa dessa direção, mas não substitui a organização da página.

### Leitura da plataforma autenticada

A plataforma usa área de trabalho predominantemente branca, navegação em verde muito claro, seleção verde arredondada, texto escuro e bordas discretas. Roxo aparece em controles e ações contextuais, enquanto as ações principais usam botões escuros. Esses papéis precisam de tokens separados.

Foram identificadas três estruturas recorrentes: aplicação com sidebar e conteúdo; configurações com rail de ícones e menu secundário; editor com etapas, painel de ferramentas e canvas. O atendimento acrescenta uma composição com lista de conversas, conversa ativa e painel contextual.

Os estados vazios variam conforme a tarefa. Campanhas apresenta escolhas de canal; biblioteca de mídia e segmentos orientam a primeira inclusão; inbox sem conversa selecionada usa uma ilustração; módulos não configurados usam uma apresentação. Essa distinção será preservada nos padrões de primeiro uso, ausência de dados, busca sem resultado e recurso indisponível.

### Interações que sustentam os padrões

1. Contatos: abertura do filtro hierárquico, escolha de atributo e visualização da condição com agrupamento And/Or; remoção apenas da condição temporária de visualização.
2. Tabelas: inspeção de seleção, ordenação disponível, paginação e configuração de colunas em drawer. A abertura do painel comprova sua composição, não um teste completo de todas as operações.
3. Histórico: abertura de período com calendário, limites e atalhos de intervalo.
4. Conteúdo: abertura de menu dividido e modal com URL, cancelar e importar.
5. Formulário: alternância entre construção e aparência, expansão das propriedades de texto e troca para prévia mobile do formulário existente.
6. Atendimento: abertura da conversa demonstrativa e do painel lateral de contato; observação dos controles de resposta, comentário, formatação e anexos.

### Amostras de estilos computados

Valores lidos em elementos específicos da interface. São evidência local e não uma reconstrução do sistema de tokens interno da Brevo.

| Amostra | Valor observado |
| --- | --- |
| Título principal da tela de usuários | Tomato Grotesk Regular, tamanho 32 px e peso computado 600 |
| Subtítulo da criação de formulário | Inter SemiBold, 24 px e peso 600 |
| Campo de nome e itens de navegação amostrados | Inter, 16 px |
| Texto de interface amostrado | #1B1B1B |
| Fundo do campo de nome | #FFFFFF |
| Borda do campo de nome | 1 px, #E3E3E3 |
| Raio do campo de nome | 16 px |
| Cor computada do controle da aba de usuários | #6358DE |

As fontes e os valores do nosso sistema serão definidos para distribuição própria. A identificação de uma fonte na referência não autoriza redistribuir seus arquivos. A escolha final terá licença documentada, alternativa autorizada e revisão das quebras de títulos.

### Limites da observação

Foi vista a grade de campanhas em duas larguras de desktop, além da prévia mobile dentro do editor de formulário. Isso não constitui uma auditoria responsiva completa da plataforma. Modo escuro, navegação mobile da aplicação, recuperação de erros de rede, teclado e tecnologias assistivas não foram validados na Brevo.

Esses comportamentos serão requisitos e verificações do nosso projeto. Kanban, WorkflowCanvas, relatórios preenchidos e editores indisponíveis na conta serão composições próprias, com contratos descritos neste roteiro. A referência contribui com linguagem visual e padrões observados, sem determinar toda a capacidade da biblioteca.

## 3. Direção visual

O sistema terá uma identidade compartilhada com duas aplicações de composição.

| Contexto | Direção |
| --- | --- |
| Sites comerciais | Tipografia expressiva, grandes áreas de marca, narrativa visual, imagens de produto e alternância entre composições |
| Plataformas | Superfícies neutras, hierarquia clara, navegação previsível, boa densidade de informação e cor concentrada em ações e estados |

### Critérios para uma aparência própria

1. Hierarquia tipográfica com proporções definidas e revisão de títulos longos em português.
2. Espaçamento consistente, ajustado à função de cada tela.
3. Composições variadas: editorial, produto em destaque, comparação, listagem e área de trabalho.
4. Ilustrações de uma mesma família visual, com contorno, perspectiva e paleta auxiliar coerentes.
5. Conteúdo demonstrativo específico e natural, com dados fictícios úteis para entender a interface.
6. Revisão visual de páginas completas, incluindo estados vazios, erros e carregamento.
7. Animação discreta e funcional, com respeito à preferência de movimento reduzido.
8. Definição de uma tela de marketing, uma entrada de plataforma e uma listagem densa antes de multiplicar os modelos.

A avaliação estética terá critérios concretos. Não será tratada como algo garantido apenas pela quantidade de componentes.

## 4. Fundações

### Tokens

Três camadas: valores base, significados e ajustes de componente quando necessários.

| Camada | Exemplos |
| --- | --- |
| Valores base | Escalas de cor, tamanhos, fontes, espaçamentos, durações |
| Significados | Marca, fundo, superfície, texto, borda, ação principal, ação contextual, foco, seleção, sucesso, atenção, erro |
| Componentes | Altura de campo, espaço interno de tabela, largura da navegação, elevação de diálogo |

Os tokens serão mantidos em JSON e exportados para variáveis CSS. O formato publicado pelo Design Tokens Community Group é a referência de interoperabilidade. Fonte: https://www.designtokens.org/tr/2025.10/format/

### Itens obrigatórios

1. Escala tipográfica para marketing, interface, dados e código.
2. Família tipográfica com condições de uso documentadas e suporte adequado ao português.
3. Escala de espaçamento e regras para composição.
4. Containers, grids, stacks, agrupamentos e alinhamentos.
5. Regras de adaptação a celular, tablet e desktop.
6. Raios, bordas, sombras e hierarquia de superfícies.
7. Iconografia consistente, incluindo tamanhos e alinhamento com texto.
8. Duração, curva e propósito de movimentos.
9. Densidades confortável e compacta.
10. Camadas, elementos fixos e sobreposições.
11. Foco, seleção e estados interativos.
12. Microtextos, rótulos, ajuda e mensagens de validação.
13. Formatação de datas, números, percentuais, moedas e horários.
14. Regras de fotografia, ilustração, recorte e composições de produto.

## 5. Dez paletas

Cada paleta terá cor de marca, ação principal, ação contextual, texto sobre ação, fundos, superfícies, bordas, foco, seleção, feedback e cores para gráficos. Marca e modo claro ou escuro serão configurações independentes. O modo escuro é uma proposta para Thamiel UI Lite; não foi observado na referência.

Os valores abaixo são uma proposta inicial própria. Não são cores extraídas do CSS da Brevo.

| Tema | Destaque de marca | Ação principal | Fundo suave | Texto na ação | Contraste desse par |
| --- | --- | --- | --- | --- | --- |
| Citrus | #B7F59B | #17251B | #F7FBF4 | #FFFFFF | 15,94:1 |
| Oceano | #BFDBFE | #1D4ED8 | #F5F8FF | #FFFFFF | 6,70:1 |
| Índigo | #C7D2FE | #4338CA | #F7F7FF | #FFFFFF | 7,90:1 |
| Violeta | #DDD6FE | #6D28D9 | #FAF7FF | #FFFFFF | 7,10:1 |
| Petróleo | #99F6E4 | #0F766E | #F3FAF9 | #FFFFFF | 5,47:1 |
| Coral | #FECDC5 | #B93832 | #FFF8F6 | #FFFFFF | 5,71:1 |
| Âmbar | #FDE68A | #92400E | #FFFBF0 | #FFFFFF | 7,09:1 |
| Terracota | #EBC7B6 | #8C432D | #FBF7F2 | #FFFFFF | 7,10:1 |
| Framboesa | #FBCFE8 | #BE185D | #FFF6FA | #FFFFFF | 6,03:1 |
| Grafite | #CBD5E1 | #334155 | #F8FAFC | #FFFFFF | 10,35:1 |

Os contrastes da tabela foram calculados para o texto branco sobre a ação principal, com arredondamento conservador. Isso não equivale à validação de um tema completo. Estados, links, bordas, gráficos e os modos escuros serão verificados durante a construção.

A WCAG 2.2 define contraste mínimo de 4,5:1 para texto comum e 3:1 para texto grande, com as exceções descritas no critério. Fonte: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

### Comportamento dos temas

1. Uma configuração central altera todos os componentes, blocos e modelos.
2. Sucesso, atenção e erro preservam seu significado, independentemente da marca.
3. Ilustrações vetoriais preparadas para tema acompanham a paleta.
4. Fotografias mantêm seu tratamento visual; não dependem de recoloração automática.
5. Séries de gráficos combinam cores, rótulos e recursos visuais auxiliares.
6. O tema pode ser exportado como configuração para um projeto consumidor.
7. Uma paleta personalizada só entra como pronta depois de validar seus pares de contraste.

## 6. Catálogo de componentes

Os nomes técnicos abaixo são propostos para o nosso sistema. Não foram extraídos do código da Brevo.

### Essenciais: 8 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C01 | Typography | Títulos, corpo, legenda, rótulo, números e código |
| C02 | Icon | Ícones, tamanhos, alinhamento, nome acessível e uso decorativo |
| C03 | Button | Principal, secundário, discreto, destrutivo, ícone, grupo, divisão de ações e carregamento |
| C04 | Link | Interno, externo, ação contextual e estados de foco |
| C05 | Badge | Status, contagem, Beta, condição de plano e categorias |
| C06 | Avatar | Imagem, iniciais, fallback e agrupamento |
| C07 | Card | Conteúdo, ação, seleção, imagem, métricas e recurso restrito |
| C08 | Divider | Separação horizontal, vertical e com rótulo |

### Navegação: 8 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C09 | Breadcrumb | Caminho, item atual e redução de caminho longo |
| C10 | Tabs | Abas, contadores, ícones e adaptação de largura |
| C11 | SegmentedControl | Alternância de visualização e opções exclusivas |
| C12 | Pagination | Página atual, tamanho de página, contagem e extremos |
| C13 | Menu | Dropdown, contexto, grupos e submenus |
| C14 | CommandPalette | Busca, comandos, grupos, atalhos e estado vazio |
| C15 | Stepper | Etapas, estado atual, progresso, conclusão e erro |
| C16 | TreeView | Hierarquia, expansão, seleção e navegação por teclado |

### Formulários: 19 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C17 | Form | Campos, rótulos, ajuda, validação, resumo de erros e submissão |
| C18 | TextField | Texto, busca, senha, telefone, moeda, CPF, CNPJ e máscaras configuráveis |
| C19 | TextArea | Texto longo, contagem e crescimento controlado |
| C20 | NumberInput | Limites, incrementos, casas decimais e edição |
| C21 | Select | Seleção simples, grupos, descrição e placeholder |
| C22 | Combobox | Busca, autocomplete, seleção múltipla e resultados assíncronos demonstrativos |
| C23 | Checkbox | Marcação, estado parcial, grupos e descrição |
| C24 | RadioGroup | Opção exclusiva, lista e opções em cards |
| C25 | Switch | Alternância, descrição e estado indisponível |
| C26 | Slider | Valor, intervalo, marcas e teclado |
| C27 | DatePicker | Data, intervalo, limites e composição com horário |
| C28 | TimePicker | Horário, limites, formato e fuso exibido quando pertinente |
| C29 | TagInput | Adição, remoção, sugestões e validação |
| C30 | FileUpload | Escolha, arraste, múltiplos arquivos, prévia, limites e erros |
| C31 | OTPInput | Código, colagem e foco entre posições |
| C32 | ColorPicker | Cor, valor textual, amostras e indicação de contraste |
| C33 | Rating | Leitura, seleção, rótulos e teclado |
| C34 | TransferList | Escolha entre listas, busca e seleção em lote |
| C35 | InlineEdit | Edição, salvar, cancelar, validação e retorno |

### Feedback e sobreposições: 11 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C36 | Alert | Informação, sucesso, atenção, erro e ação contextual |
| C37 | Toast | Retorno temporário, ação, fechamento e anúncio acessível |
| C38 | Tooltip | Ajuda curta por foco e ponteiro |
| C39 | Popover | Conteúdo contextual, alinhamento e fechamento |
| C40 | Dialog | Formulário, confirmação, destrutivo e gerenciamento de foco |
| C41 | Drawer | Painel lateral, detalhe e formulário |
| C42 | Progress | Determinado, indeterminado, etapas e estado de falha |
| C43 | Spinner | Carregamento local e rótulo acessível |
| C44 | Skeleton | Reservas de espaço para conteúdo, lista, tabela e mídia |
| C45 | EmptyState | Primeiro uso, ausência de registros, busca sem resultado, erro e permissão |
| C46 | GuidedTour | Passos, alvo, avançar, voltar, encerrar e retomada demonstrativa |

### Dados e organização: 11 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C47 | DataTable | Ordenação, filtros, seleção, ações em lote, paginação, colunas, fixação e edição prevista |
| C48 | DescriptionList | Resumos, metadados e pares de rótulo e valor |
| C49 | List | Lista simples, seleção, ações, agrupamento e volume elevado quando necessário |
| C50 | Accordion | Expansão simples ou múltipla e estados controlados |
| C51 | Timeline | Histórico, atividades, agrupamento e status |
| C52 | Metric | Indicador, variação, contexto, tendência e ausência de dados |
| C53 | Chart | Linha, área, barras, empilhado, rosca, distribuição, legenda e tooltip |
| C54 | Calendar | Agenda de eventos, visualizações, seleção e edição demonstrativa |
| C55 | Kanban | Colunas, cards, movimentação, limites e alternativa ao arraste |
| C56 | JSONViewer | Estrutura, expansão, busca e cópia |
| C57 | CodeBlock | Código, linguagem, quebra de linha e cópia |

### Conteúdo e mídia: 7 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C58 | Image | Proporção, recorte, carregamento, legenda e fallback |
| C59 | Carousel | Avançar, voltar, indicadores, teclado e controle de movimento |
| C60 | VideoPlayer | Controles, poster, legendas quando fornecidas e estados de carregamento |
| C61 | AudioPlayer | Reproduzir, pausar, tempo, progresso e volume |
| C62 | PDFViewer | Arquivo demonstrativo, navegação, zoom, carregamento e falha |
| C63 | RichTextEditor | Formatação, listas, links, desfazer, refazer e conteúdo controlado |
| C64 | DiffViewer | Comparação de texto, alterações e modo de leitura |

### Ferramentas avançadas: 6 famílias

| ID | Família | Cobertura |
| --- | --- | --- |
| C65 | FilterBuilder | Regras, grupos, operadores, validação e exportação de configuração |
| C66 | WorkflowCanvas | Nós, conexões, seleção, zoom, propriedades e salvamento de representação |
| C67 | ResizablePanels | Painéis, limites, redimensionamento e alternativa por teclado |
| C68 | FileExplorer | Arquivos, pastas, busca, seleção, grade e lista |
| C69 | CodeEditor | Edição, linguagem, validação demonstrativa e integração isolada |
| C70 | MarkdownEditor | Edição, prévia, formatação e conteúdo controlado |

### Limites das ferramentas avançadas

WorkflowCanvas monta e salva a representação visual de um fluxo. A execução de automações será responsabilidade da aplicação consumidora. Calendar organiza eventos demonstrativos; sincronização externa será integração do produto. Editores e visualizadores terão recursos e formatos suportados documentados. Grandes bibliotecas entrarão apenas nos módulos que precisam delas.

### Contratos mínimos das ferramentas avançadas

| Família | Operações comprometidas na v1 | Integração ou limite |
| --- | --- | --- |
| Calendar | Mês, semana e agenda; selecionar, criar e editar eventos locais com início e fim | Dados e alterações por callbacks; recorrência e sincronização externa pertencem ao produto |
| Kanban | Colunas configuráveis, cards, movimentação por arraste e por comando, limites opcionais e retorno de alteração | Estado controlado; colaboração simultânea e regras comerciais externas |
| PDFViewer | Abrir PDF autorizado pelo consumidor, trocar página, zoom e exibir carregamento ou erro | Visualização; formatos, tamanho e origem permitidos documentados; sem edição ou OCR |
| RichTextEditor | Títulos, parágrafos, ênfase, listas, links, desfazer e refazer | Documento JSON com conversão documentada; conteúdo renderizado deve passar por tratamento apropriado de HTML |
| DiffViewer | Comparação textual por linha, modo lado a lado e modo unificado | Leitura de diferenças; resolução de conflitos fica com a aplicação |
| FilterBuilder | Regras tipadas, operadores compatíveis, grupos And/Or, validação e serialização | Schema JSON e avaliador demonstrativo local; consulta ao servidor por adaptação do consumidor |
| WorkflowCanvas | Criar, mover e remover nós e conexões, selecionar, ampliar, editar propriedades e serializar | JSON versionado; validação de estrutura, sem motor de execução |
| ResizablePanels | Divisão horizontal e vertical, tamanhos mínimos e máximos e ajuste por teclado | Tamanhos controláveis e persistência opcional fornecida pelo consumidor |
| FileExplorer | Pastas, caminho, busca, seleção, grade, lista, ordenação e prévia de formatos suportados | Modelo comum de arquivo e callbacks; armazenamento e permissões reais externos |
| CodeEditor | Texto controlado, sintaxe para JSON, JavaScript, TypeScript e CSS, busca e edição | Validação demonstrativa de JSON; execução de código e serviços de linguagem fora do componente |
| MarkdownEditor | Edição, atalhos de formatação, prévia e alternância entre painéis | Markdown documentado, política de HTML explícita e renderização segura |

Os schemas de filtro, fluxo, documento e formulário terão versão e exemplos importáveis. A demonstração deverá permitir exportar, restaurar e reabrir uma configuração válida, preservando o conteúdo previsto pelo contrato.

A verificação inicial usará cenários definidos: tabela com 5.000 registros demonstrativos e paginação, explorador com 500 itens, canvas com 50 nós e 100 conexões, texto de editor com 100 KB e PDF de 50 páginas. Esses são cenários de aceite a testar, não capacidades já medidas. Limites, carregamento sob demanda e resultados de desempenho serão documentados por componente antes de marcá lo como pronto.

## 7. Vinte e cinco blocos de marketing

| ID | Bloco | Variações previstas |
| --- | --- | --- |
| M01 | Cabeçalho | Navegação simples, mega menu e menu mobile |
| M02 | Hero | Editorial, produto, imagem, vídeo e formulário |
| M03 | Faixa de marcas | Grade, faixa e variação responsiva |
| M04 | Benefícios | Grade, lista editorial e destaques |
| M05 | Recurso com imagem | Texto e imagem, alternância e detalhes |
| M06 | Comparativo | Produtos, recursos ou abordagens |
| M07 | Como funciona | Etapas, sequência e ilustrações |
| M08 | Resultados | Números, contexto e indicadores demonstrativos |
| M09 | Demonstração de produto | Composição de interface, legenda e destaque |
| M10 | Planos e preços | Periodicidade, cartões e destaque de plano |
| M11 | Comparação de planos | Matriz, categorias e explicações |
| M12 | Depoimentos | Citação, avatar, vídeo opcional e contexto |
| M13 | Cases | Grade, destaque e chamada para leitura |
| M14 | Integrações | Grade, categorias, busca e detalhe |
| M15 | Perguntas frequentes | Lista, grupos e navegação |
| M16 | Chamada para ação | Simples, ilustrada e contextual |
| M17 | Captura de lead | Formulário, validação e confirmação |
| M18 | Newsletter | Compacta, editorial e confirmação |
| M19 | Grade de artigos | Destaque, categorias e paginação |
| M20 | Artigo editorial | Sumário, autoria, mídia, citação e relacionados |
| M21 | Anúncio de topo | Aviso, campanha, link e fechamento |
| M22 | Equipe e empresa | Pessoas, história, valores e apresentação |
| M23 | Contato | Formulário, canais e localização fornecida pelo projeto |
| M24 | Rodapé | Simples, institucional, produto e navegação extensa |
| M25 | Preferências de cookies | Painel visual, categorias e preferências demonstrativas |

## 8. Vinte e cinco padrões de plataforma

| ID | Padrão | Comportamento demonstrável |
| --- | --- | --- |
| P01 | Estrutura da aplicação | Sidebar, topbar, navegação, conta, pesquisa, mobile e variantes com menu secundário ou painéis de editor |
| P02 | Lista de registros | Busca, filtro, ordenação, seleção e ações em lote |
| P03 | Detalhe de registro | Resumo, abas, histórico, anexos e ações |
| P04 | Dashboard | Métricas, gráficos, períodos e estados sem dados |
| P05 | Autenticação | Login, cadastro, recuperação e verificação demonstrativos |
| P06 | Onboarding | Etapas, progresso, validação e retomada local |
| P07 | Configurações | Rail de navegação, menu secundário, perfil, organização, preferências e notificações |
| P08 | Equipe e permissões | Convite demonstrativo, papéis e matriz visual de acesso |
| P09 | Plano e consumo | Plano, limites, faturas e alteração demonstrativa |
| P10 | Biblioteca de conteúdo | Arquivos, pastas, grade, lista, busca e prévia |
| P11 | Inbox | Lista, busca, status, conversa ativa, resposta, comentário e painel de contato |
| P12 | Composição de mensagem | Texto, anexos, variáveis, prévia e validação |
| P13 | Campanhas | Escolha de canal, lista, criação, revisão e estados |
| P14 | Contatos | Lista, perfil, tags, atividades e campos personalizados |
| P15 | Credenciais | Exibição mascarada e criação, cópia e revogação demonstrativas |
| P16 | Integrações | Catálogo, configuração e teste demonstrativo |
| P17 | Webhooks | Endpoints fictícios, entregas, detalhes e tentativa demonstrativa |
| P18 | Auditoria | Autor, ação, recurso, horário, pesquisa e filtros |
| P19 | Notificações | Agrupamento, lidas, não lidas, preferências e ação |
| P20 | Importação e exportação | Mapeamento, validação, progresso e resultado local |
| P21 | Automação | Canvas, propriedades, validação e salvamento demonstrativo |
| P22 | Relatórios | Filtros, gráfico, tabela e exportação local |
| P23 | Criador de formulários | Etapas, blocos, campos, ordem, propriedades, obrigatório, validação, prévia desktop e mobile e schema |
| P24 | Tarefas e processamento | Fila demonstrativa, progresso, sucesso, falha e tentativa |
| P25 | Playground de API | Requisição fictícia, parâmetros, exemplo, resposta e estados |

Recursos que dependem de serviços externos terão contratos de integração e simulações identificadas. Autenticação real, permissões no servidor, cobrança, envio de campanhas e execução de automações pertencem aos produtos consumidores.

## 9. Vinte e quatro modelos completos

| ID | Modelo | Objetivo |
| --- | --- | --- |
| T01 | Home institucional | Apresentar empresa, produtos e chamadas |
| T02 | Landing page de produto | Apresentar proposta, funcionamento e conversão |
| T03 | Preços | Planos, comparativo e perguntas frequentes |
| T04 | Catálogo público de integrações | Descoberta e detalhe |
| T05 | Portal editorial | Conteúdo, categorias e destaques |
| T06 | Artigo | Leitura e conteúdo relacionado |
| T07 | Acesso à conta | Login, cadastro, recuperação e verificação |
| T08 | Onboarding | Configuração inicial demonstrativa |
| T09 | Dashboard | Resumo de operação e métricas |
| T10 | Primeiro uso de campanhas | Escolha de canal por cards ilustrados |
| T11 | Listagem de campanhas | Registros, filtros e ações |
| T12 | Criação de campanha | Etapas, composição, revisão e confirmação local |
| T13 | Listagem de contatos | Busca, filtros, seleção e importação |
| T14 | Detalhe de contato | Dados, tags, atividades e histórico |
| T15 | Criador de formulários | Montagem e prévia com estado local |
| T16 | Biblioteca de conteúdo | Arquivos, pastas e prévia |
| T17 | Atendimento | Inbox e conversa com contexto |
| T18 | Editor de automação | Fluxo, propriedades e validação |
| T19 | Integrações técnicas | Credenciais, webhooks e configuração |
| T20 | Relatórios e operação | Métricas, tabela e processamento |
| T21 | Plano e faturamento | Consumo, limites e faturas fictícias |
| T22 | Configurações | Organização, perfil e preferências |
| T23 | Equipe e acesso | Usuários, convites e papéis demonstrativos |
| T24 | Portal de desenvolvedor | Documentação e playground de API |

Os modelos formarão pequenos fluxos navegáveis. O usuário poderá ir da lista ao detalhe, editar dados demonstrativos, voltar e manter o estado local. Cada modelo terá conteúdo próprio suficiente para testar textos longos, números, carregamento e ausência de dados.

## 10. Imagens e recursos visuais

1. Criar uma família inicial de 12 ilustrações para comunicação, contatos, dados, arquivos, automação, integrações, formulários, equipe, segurança, consumo, relatórios e primeiro uso.
2. Criar seis composições maiores de produto para hero e seções de recursos, usando interfaces produzidas com os próprios componentes.
3. Definir proporções, margens, contorno, sombras, recorte e paleta auxiliar.
4. Usar vetores ou composições em código quando a imagem precisar responder ao tema.
5. Preparar estados ilustrados de vazio, busca, erro, sucesso e ausência de permissão como variações da família visual.
6. Selecionar fotografias apenas quando contribuírem para a composição, com origem e condições de uso registradas.
7. Registrar origem, licença e uso previsto de ícones, fontes e imagens.

As imagens terão função na página. Capturas de produto serão produzidas a partir do nosso próprio sistema. Gráficos e informações exatas serão renderizados com dados, preservando legibilidade e adaptação.

## 11. Arquitetura e distribuição

### Base proposta

React e TypeScript para componentes. Tokens JSON e variáveis CSS como camada visual independente. A compatibilidade será confirmada contra um projeto consumidor representativo antes de fixar versões.

O uso de primitivas acessíveis, como Radix, é uma opção para diálogos, menus e controles complexos. A documentação oficial descreve suporte a ARIA, foco e teclado. Isso auxilia a construção, mas a composição final continua exigindo verificação. Fonte: https://www.radix-ui.com/primitives/docs/overview/accessibility

### Organização proposta

| Área | Conteúdo |
| --- | --- |
| packages/tokens | Tokens, temas, geração de CSS e contratos de marca |
| packages/ui | Componentes, layouts, blocos e padrões React |
| apps/showcase | Site de demonstração e documentação |
| starters | Projetos mínimos para iniciar novas aplicações |
| docs | Direção visual, decisões, integração e manutenção |
| assets | Recursos visuais e registro de origem |

Dois pacotes publicáveis são suficientes inicialmente: tokens e interface. Blocos, layouts e padrões ficam organizados dentro da biblioteca, com importações específicas para evitar carregar ferramentas pesadas sem necessidade.

### Regras técnicas

1. A biblioteca recebe dados e ações por propriedades e callbacks.
2. O consumidor escolhe seu roteador, autenticação, API e gerenciamento de estado.
3. Bibliotecas de gráficos, editores e visualizadores são isoladas.
4. Versões compatíveis, dependências compartilhadas e componentes interativos ficam documentados.
5. Um starter Vite e um exemplo de integração Next.js serão usados para validar os ambientes declarados.
6. Tokens e CSS podem ser reaproveitados em outras tecnologias. Componentes React exigem adaptação para frameworks diferentes.
7. A distribuição inicial poderá usar pacotes gerados com versão fixa; o canal de publicação será definido junto ao repositório.
8. A atualização de um projeto consumidor será explícita e acompanhada de notas de migração quando necessário.

### Integração em projetos existentes

1. Prefixar tokens com `--th-` e isolar os seletores da biblioteca, evitando regras genéricas que alterem elementos do projeto hospedeiro.
2. Não exigir reset global. A biblioteca terá estilos de base restritos aos seus componentes e uma opção explícita para projetos novos.
3. Separar a importação de fontes dos estilos de componentes. O consumidor poderá fornecer uma família compatível por token.
4. Propagar tema e modo aos portais de diálogos, menus e tooltips. Uma sobreposição não poderá perder o tema ao sair da árvore visual do componente.
5. Permitir áreas com temas diferentes na mesma página quando necessário, sem reescrever todos os tokens globais.
6. Validar dois cenários: projeto novo consumindo o pacote gerado e aplicação existente mantendo seus estilos atuais enquanto adota uma tela do sistema.
7. Documentar estados no servidor, hidratação e montagem de componentes interativos nos ambientes declarados como compatíveis.

## 12. Site de demonstração

### Áreas

1. Introdução e direção visual.
2. Fundações e temas.
3. Componentes pesquisáveis.
4. Blocos de marketing.
5. Padrões de plataforma.
6. Modelos completos.
7. Guia de adoção e atualizações.

### Controles globais

Escolha de uma das dez paletas, modo claro ou escuro, densidade, largura de prévia, busca, cópia de configuração e restauração dos dados demonstrativos.

### Página de cada componente

Exemplo funcional, propriedades principais, variantes, estados, código de uso, orientação de composição, acessibilidade, limitações e links para os modelos que o utilizam.

O showroom não deve duplicar implementações da biblioteca. Uma correção no componente deve refletir na demonstração e nos modelos.

## 13. Reutilização com ChatGPT e Codex

O ganho de tempo virá de regras e exemplos locais ao projeto, além da existência dos componentes.

| Arquivo previsto | Função |
| --- | --- |
| AGENTS.md | Regras de trabalho e uso obrigatório do sistema dentro do repositório |
| DESIGN.md | Direção visual, composição e exemplos de referência |
| component_registry.json | Catálogo com propósito, importação, propriedades e exemplos |
| THEMING.md | Seleção, criação e validação de temas |
| RECIPES.md | Receitas de telas e combinações recorrentes |
| INTEGRATION.md | Instalação e adaptação de projetos existentes |
| CHANGELOG.md | Evolução e migrações |

### Regras que acompanharão os starters

1. Consultar o catálogo pertinente à tarefa antes de criar um componente.
2. Usar tokens para cores, espaçamentos, tipografia, bordas e raios.
3. Montar telas a partir dos layouts e padrões existentes.
4. Criar uma nova variação somente quando houver uma necessidade identificável.
5. Incorporar à biblioteca os padrões recorrentes úteis.
6. Registrar alterações de contratos e sua migração.
7. Executar as verificações previstas pelo projeto.
8. Ler somente a documentação necessária à tarefa, evitando reenviar todo o catálogo em cada conversa.

### Exemplo de instrução futura

“Use Thamiel UI Lite, tema Oceano e densidade compacta. Monte a lista de contatos a partir do padrão P14, com o layout de plataforma e os componentes existentes.”

O exemplo funciona quando o projeto possui a biblioteca, a versão e essas instruções. Uma mensagem guardada somente nesta conversa não instala o sistema nem garante sua disponibilidade em todo repositório futuro.

## 14. Roteiro de execução

| Etapa | Trabalho | Entrega verificável |
| --- | --- | --- |
| 1. Auditoria | Consolidar a leitura pública e autenticada, componentes observados e limites de acesso | Concluída para o roteiro: matriz na seção 2 e inventário desta versão |
| 2. Direção visual | Tipografia, composição, imagens e três telas de calibração | Landing page, primeiro uso de plataforma e listagem densa |
| 3. Fundações | Tokens, temas, modos, densidade e regras responsivas | Base visual aplicada às três telas |
| 4. Biblioteca essencial | Elementos básicos, formulários, navegação e feedback | Famílias implementadas com exemplos e contratos |
| 5. Dados e ferramentas | Tabelas, gráficos, calendário, editores e builders | Interações demonstráveis e limites documentados |
| 6. Blocos e padrões | Composições de marketing e plataformas | Catálogos M01 a M25 e P01 a P25 |
| 7. Modelos e imagens | Aplicações completas e recursos visuais próprios | Modelos T01 a T24 navegáveis |
| 8. Showroom e adoção | Catálogo, busca, documentação, starters e regras de agentes | Uso demonstrado em projeto consumidor |
| 9. Qualidade | Comportamento, responsividade, temas, acessibilidade e regressões | Checklist sem pendências no escopo da v1 |
| 10. Preparação para Git | Organização final, histórico, licença, instruções e distribuição | Projeto pronto para o repositório definido depois |

A ordem admite trabalho paralelo em itens independentes. A direção visual precisa estar consolidada antes da expansão do catálogo. As etapas são marcos de trabalho. Prazo de calendário e custo de execução dependerão da implementação e validação das primeiras telas e dos componentes avançados.

## 15. Critérios de aceite

### Por componente ou padrão

1. Implementação reutilizável com API documentada.
2. Demonstração funcional usando a implementação real.
3. Estados relevantes: repouso, foco, interação, carregamento, vazio, erro, sucesso, seleção ou indisponibilidade conforme a função.
4. Adaptação responsiva documentada.
5. Uso por teclado, nomes acessíveis e foco coerente.
6. Consumo dos tokens e suporte aos temas previstos.
7. Conteúdo de exemplo em português, com casos de tamanho e volume realistas.
8. Limitações e integrações necessárias declaradas.

### Comportamento

Busca filtra dados. Ordenação altera a ordem. Paginação muda os registros. Formulários validam. Diálogos abrem, fecham e devolvem o foco. Seleção em lote funciona. Editores alteram e preservam o estado demonstrativo. Arraste possui alternativa adequada. Ações externas são identificadas como demonstração. Navegação leva a destinos válidos.

### Temas e responsividade

Verificar os pares semânticos nas dez paletas e nos dois modos. Revisar telas representativas nas larguras de 360, 768, 1280 e 1440 pixels, além de situações intermediárias relevantes. Verificar zoom, conteúdo longo e navegação com teclado. Tabelas e editores terão estratégia própria para telas pequenas.

### Acessibilidade

Objetivo: atender aos critérios aplicáveis da WCAG 2.2 AA no escopo entregue, com verificação automática e manual. O checklist incluirá contraste, teclado, foco visível, ordem de leitura, rótulos, erros de formulário, alternativas de arraste e preferência de movimento reduzido. Um scanner sem erros não será tratado como certificação completa.

### Verificações técnicas

Build, tipos, importações, consumo dos pacotes, fluxos centrais e regressões visuais relevantes. Testes serão concentrados em contratos e riscos concretos. A biblioteca deverá ser instalada a partir do artefato gerado em um projeto consumidor limpo, comprovando a reutilização sem copiar código interno. Uma integração representativa em projeto existente também verificará conflitos de estilos, fontes e sobreposições.

### Matriz de conclusão

| ID | Código | Demonstração | Documentação | Tema | Responsivo | Interação e acesso | Situação |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Cada item C, M, P ou T | Caminho | Rota | Referência | Verificado ou pendente | Verificado ou pendente | Verificado ou pendente | Pronto ou pendente |

Os campos começam pendentes. Somente evidência real muda um item para pronto. A v1 será encerrada quando todos os itens comprometidos atenderem aos seus critérios.

## 16. Entrega e limites

O resultado será código reutilizável, site demonstrativo, temas, recursos visuais, documentação, starters e uma matriz de cobertura preenchida. O repositório será preparado para evolução e adoção gradual nos projetos existentes.

O design system fornece interfaces e contratos para integração. Serviços de envio, banco de dados, pagamentos, autenticação de produção, regras de permissão no servidor e execução de automações serão conectados por cada produto.

A economia de tempo e tokens será medida durante a adoção: criar uma nova tela a partir dos padrões, trocar o tema de forma central e integrar um projeto consumidor. Nenhuma porcentagem de economia é prometida antes dessa comparação.

## 17. Próximo marco

A auditoria das principais áreas disponíveis está registrada neste documento. O próximo marco de construção são três telas de calibração visual: landing page de produto, primeiro uso de campanhas e listagem de contatos. Elas usarão a mesma base de tokens e componentes, com troca global de tema, para fixar a qualidade visual e funcional antes da expansão da biblioteca.

O roteiro está entregue antes do início da implementação, conforme solicitado. A próxima etapa deverá produzir essas telas concretas e revisáveis. Nome definitivo, destino do Git e eventual pacote privado podem ser definidos quando forem necessários à distribuição.

## Referências

1. Brevo, site público observado em 12/12/2026: https://www.brevo.com/?r=t
2. Captura da tela de campanhas enviada por Thiago nesta conversa.
3. Campanhas e criação inicial observadas: https://app.brevo.com/campaigns/listing e https://app.brevo.com/marketing-campaign/campaign-setup
4. Formulários, criação e entrada do editor existente: https://app.brevo.com/contact/forms-app/subscription/create e https://app.brevo.com/contact/forms-app/update
5. Conteúdo, lista e detalhe de contato: https://app.brevo.com/content-hub, https://app.brevo.com/contact/list e https://app.brevo.com/contact/index/1
6. Listas, segmentos e estatísticas: https://app.brevo.com/contact/list-listing, https://app.brevo.com/contact/segment e https://app.brevo.com/marketing-reports/statistics
7. Conversas demonstrativas, preferências e equipe: https://conversations-app.brevo.com/conversations/open, https://app.brevo.com/settings/advanced e https://app.brevo.com/user/member
8. Design Tokens Community Group, formato publicado: https://www.designtokens.org/tr/2025.10/format/
9. W3C, critério de contraste: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
10. Radix Primitives, documentação de acessibilidade: https://www.radix-ui.com/primitives/docs/overview/accessibility

Todas as decisões de arquitetura, contagens, temas e entregas são propostas para Thamiel UI Lite. Não representam uma descrição do código interno ou da arquitetura da Brevo.
