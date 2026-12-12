# Verificação da versão 0.1.0

Data: 12 de dezembro de 2026.

## Escopo entregue

O registro relaciona 70 famílias de componentes, 25 blocos de site, 25 padrões de plataforma e 24 modelos. São 144 entradas de catálogo; não são 144 componentes básicos diferentes. Cada entrada tem implementação, demonstração e caminho de origem.

As 10 paletas compartilham tokens semânticos, modos claro e escuro e densidades confortável e compacta. As fontes JSON geram o CSS e 20 documentos DTCG, um por combinação de paleta e modo. Há 12 famílias de ilustrações SVG próprias e seis composições de produto em HTML.

## Evidências automatizadas

| Verificação | Resultado |
| --- | --- |
| TypeScript do código de produção | Sem erros |
| Registro e caminhos de origem | 144 entradas conferidas |
| Correspondência entre fontes JSON, CSS e DTCG | Aprovada |
| Temas e contrastes selecionados | 3 testes aprovados |
| Núcleo e acessibilidade estrutural | 52 testes aprovados |
| Contratos dos componentes avançados | 10 testes aprovados |
| Montagem das composições e fluxos centrais | 77 testes aprovados |
| Total da suíte | 142 testes aprovados, quatro arquivos |
| Build de produção do catálogo | Concluído |
| Geração dos dois pacotes npm locais | Concluída, incluindo declarações TypeScript e CSS |
| Instalação do tarball no starter Vite independente | Concluída, sem aliases para o código fonte |
| TypeScript e build do starter consumidor | Concluídos |

Os testes montam as implementações reais. A cobertura de montagem é uma verificação de integridade, não a validação de todas as combinações de propriedades.

Foram exercitados validação de formulário, OTP, busca por teclado, diálogo com Escape e devolução de foco, propagação de tema em portal, transfer list, ordenação e edição de tabela, paginação, seleção, movimentação de Kanban, filtros aninhados, criação de evento, schema do fluxo visual e sanitização de Markdown.

Os fluxos de composição cobrem lista de contatos, detalhe e persistência da edição; resposta e nota interna em atendimento; adição, configuração, reordenação e envio demonstrativo de campos do construtor de formulários.

## Revisão no navegador

A revisão visual usou o catálogo real em Chromium. Foram conferidos a página inicial, a troca Citrus/Oceano, modos claro e escuro, abertura do painel de temas, ampliação de exemplos e os modelos de site de produto, primeiro uso de campanhas e lista de contatos. A busca na listagem e a abertura do contato correspondente funcionaram.

Também foram conferidos o carregamento do PDF de 50 páginas e a passagem da página 1 para a 2, a criação e renomeação de um nó no editor de fluxos e a edição com desfazer no editor de texto.

A prévia de celular usa um iframe com viewport de 375 pixels, permitindo que as media queries do exemplo sejam efetivamente aplicadas. O primeiro uso de campanhas foi conferido nessa largura. A navegação mobile foi aberta e fechada com Escape; o foco retornou ao botão de abertura. A sidebar fechada não permaneceu na árvore acessível, e a dupla rolagem externa foi corrigida e conferida.

## Tamanho e carregamento

No build medido, o JavaScript inicial do catálogo ficou em aproximadamente 581 kB antes de gzip e 176 kB com gzip. O módulo compartilhado dos editores tem aproximadamente 1,04 MB antes de gzip e 347 kB com gzip, carregado quando uma dessas ferramentas é aberta. O Vite emite um aviso de tamanho para esse módulo; o build conclui. O worker de PDF é um arquivo separado de aproximadamente 1,23 MB. Esses valores descrevem esta compilação, não uma medição de experiência em redes móveis.

O starter consumidor gera um JavaScript inicial de aproximadamente 257 kB antes de gzip e 82 kB com gzip. Os arquivos das ferramentas avançadas são emitidos separadamente.

## Limites desta verificação

O scanner de acessibilidade do núcleo verifica regras estruturais A/AA com contraste desativado no ambiente de testes. Os testes de tema conferem pares de cores selecionados. Isso não é uma certificação de conformidade integral WCAG. Teclado, leitores de tela, textos reais e todas as combinações de estado exigem validação no produto consumidor.

Não houve uma matriz completa de Safari, Firefox, Android e iOS. Os cenários de carga máxima do roteiro ainda não foram integralmente medidos. Tabelas e listas desta versão não usam virtualização. O aplicativo que tiver milhares de registros deve conectar paginação no servidor ou acrescentar virtualização conforme sua necessidade.

O exemplo de Next documenta o uso em componente cliente, mas não representa um aplicativo Next completo validado em produção. O consumidor Vite é a referência de instalação desta versão.

## Limites funcionais

Autenticação, cobrança, envio, integrações, credenciais e dados de negócio são demonstrativos. As ações locais não chamam os respectivos provedores externos. O projeto consumidor fornece backend, autorização e persistência de produção.

O calendário não inclui recorrência nem sincronização externa. O canvas de automação edita e exporta um fluxo, sem motor de execução. O diff compara posições de linhas, sem mesclagem. O seletor de data e hora usa controles nativos. Máscaras não validam documentos. A biblioteca de arquivos usa URLs temporárias para uploads locais. Consulte os contratos em API_CORE.md e API_ADVANCED.md para limites específicos.

## Critério para adoção

Use a versão instalada, escolha os componentes necessários e conecte os contratos ao produto. Antes de colocar uma tela em produção, valide os fluxos que ela usa com seus dados, permissões, erros e serviços reais.
