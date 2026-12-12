# Verificação dos componentes essenciais

## Escopo executado

Arquivos verificados: `packages/ui/src/core.tsx`, `core.css` e `core-demos.tsx`.

Em 12 de dezembro de 2026, foram executados **52 testes automatizados com resultado positivo** na etapa de implementação do core. A execução final usou diretamente `tests/core.test.tsx`, com seus imports relativos ao repositório.

| Grupo | Quantidade | Evidência |
| --- | --- | --- |
| Montagem do catálogo C01–C46 | 46 | Cada ramo real de `CoreDemo` monta com ThemeProvider, tema Oceano e modo escuro, sem falha de renderização. |
| OTP | 1 | Colar seis dígitos distribui os valores e dispara conclusão com o código completo. |
| Dialog | 1 | Abre, recebe atributos do tema local, associa descrição, fecha com Esc e devolve foco ao botão de origem. |
| TransferList | 1 | Seleção e ação movem Bruno Costa para a lista de participantes, alterando o valor controlado. |
| Form | 1 | Envio vazio apresenta erros em português; preenchimento válido remove erro e executa confirmação local. |
| Combobox | 1 | Busca digitada e Enter escolhem a opção e fecham a lista. |
| Estrutura de acessibilidade | 1 | Executa axe sobre os 46 exemplos com regras estruturais WCAG A/AA; sem violações detectadas no conjunto executado. |
| **Total** | **52** | **Todos passaram na execução registrada.** |

## Reproduzir

Depois de instalar as dependências do projeto, executar a partir da raiz:

```bash
npm test -- tests/core.test.tsx
```

O arquivo de teste pressupõe ambiente `jsdom` na configuração global de Vitest. Não cria configuração própria no projeto. Usa React Testing Library, user-event e axe-core, já declarados nas dependências de desenvolvimento.

Na execução foi usada uma configuração temporária equivalente com `environment: 'jsdom'`, apontando para o arquivo final do repositório. O arquivo de teste é mantido para reprodução pela configuração global.

Para conferir tipos:

```bash
npm run typecheck
```

A última execução de TypeScript nesta etapa terminou sem erros, incluindo o comando global do projeto. Isso verifica os tipos no estado do código observado; o build de distribuição e o QA visual são etapas adicionais.

Também foram compilados os **47 exemplos TSX** exportados por `coreSnippets`, cobrindo C01 a C46 e C50. A verificação criou um programa TypeScript virtual em modo estrito, com importação pública resolvida contra `core.tsx`: **zero diagnósticos**. Isso valida nomes de exportação, tipos de propriedades, callbacks e sintaxe dos exemplos copiados pelo catálogo. Não transforma cada snippet em teste de integração separado.

## O que os testes não comprovam

1. O teste de montagem valida integridade das 46 entradas, não cada combinação de propriedade ou comportamento.
2. axe executa em DOM simulado. A regra de contraste é desativada nesse teste, pois jsdom não mede renderização visual. Nenhuma certificação de WCAG é alegada.
3. O teste de tema confirma atributos do portal. Não mede cores computadas no navegador, contraste, tipografia ou todos os pares das dez paletas.
4. Não substitui revisão em 360, 768, 1280 e 1440 px, zoom, leitores de tela e teclado real.
5. Não confirma a aparência nativa dos seletores de data, hora, cor ou select em todos os sistemas operacionais.
6. Seleção de arquivos, geração de miniaturas, download e clipboard precisam de verificação no navegador e políticas do ambiente consumidor.
7. Não testa serviços externos. Todas as ações de demonstração são locais.

## Ajustes realizados a partir da revisão

1. Dialog e Drawer preservam o elemento focado antes da abertura e o restauram no fechamento.
2. Descrições dos diálogos têm associação explícita; Popover possui nome acessível.
3. Toast é renderizado no body e recebe o tema da origem; foco e ponteiro preservam o tempo restante.
4. A ponte de tema dos portais acompanha alterações de atributos e tokens no escopo de origem.
5. Mensagens de validação nativa do Form são resumidas em português. Nomes de campo repetidos são preservados como arrays, e erros personalizados tentam focar o campo correspondente.
6. Intervalos de Slider têm nomes separados para mínimo e máximo. A descrição do Switch está associada ao controle.
7. Menu contextual reconhece Shift+F10, além do botão direito. Breadcrumb sem destino é texto, sem link fictício.

O QA visual consolidado e os cenários de consumo do pacote pertencem à validação geral do projeto, descrita nos documentos de entrega. Este registro se limita ao trabalho efetivamente executado nos componentes essenciais.
