# Thamiel UI Lite

Biblioteca de interface em React e TypeScript, com temas, componentes, blocos de sites, padrões de plataforma e modelos completos. O showroom usa as mesmas implementações exportadas para os projetos consumidores.

## Instalar em outro projeto

O repositório é público. Instale uma versão por HTTPS:

```sh
npm install "git+https://github.com/thiagothamiel/thamiel-ui-lite.git#v0.1.0"
```

O pacote instalado se chama `@thamiel/ui-lite`. A biblioteca compilada está no Git, pronta para importação. O consumidor deve ter React 19.2 ou superior dentro da linha 19. O lockfile do consumidor registra o commit resolvido; cada projeto escolhe quando atualizar.

Veja [Integração](docs/INTEGRATION.md), [Receitas](docs/RECIPES.md) e [Lançamentos](docs/RELEASE.md).

## Desenvolver a biblioteca

```sh
npm ci
npm run dev
```

## Verificar e gerar

```sh
npm run typecheck
npm test
npm run check:registry
npm run check:tokens
npm run build:showcase
npm run build:packages
npm run check:distribution
```

`build:packages` gera dois arquivos instaláveis em `artifacts`: `@thamiel/ui-lite` e `@thamiel/ui-lite-tokens`. Eles ainda não estão publicados no npm. O starter em `starters/vite` consome esses artefatos locais.

## Usar

```tsx
import { ThemeProvider, Button } from '@thamiel/ui-lite';
import '@thamiel/ui-lite/styles.css';

export function App() {
  return <ThemeProvider initialTheme="citrus">
    <Button onClick={() => console.log('Olá!')}>Começar</Button>
  </ThemeProvider>;
}
```

As fontes são opcionais. O catálogo usa Inter e Manrope, distribuídas pelos respectivos pacotes Fontsource com suas condições de licença. O consumidor pode definir `--th-font` e `--th-font-display` dentro de seu escopo.

## Organização

| Diretório | Conteúdo |
| --- | --- |
| packages/tokens | Paletas, tokens, contraste e CSS independente de framework |
| packages/ui | Componentes, layouts, blocos, padrões e templates React |
| apps/showcase | Catálogo navegável com demonstrações e temas |
| starters/vite | Exemplo de consumo a partir dos pacotes gerados |
| docs | Roteiro, catálogo, contratos, decisões e validação |
| tests | Verificações dos contratos e interações centrais |

## Escopo e estado

O inventário contém 70 famílias de componentes, 25 blocos de marketing, 25 padrões de plataforma e 24 modelos. O registro aponta cada entrada para sua origem. Estar implementado não significa que todos os critérios de produção estejam certificados: consulte `docs/VALIDATION.md` e os limites dos contratos.

Os dados são fictícios. Ações externas, como envio de campanha, cobrança, autenticação e integrações, usam demonstrações locais. Conecte o backend, a persistência, as regras de autorização e os provedores no produto consumidor.

## Distribuição

Repositório público para colaboração; a licença de redistribuição ainda não foi definida. O pacote mantém `UNLICENSED`. As dependências preservam suas próprias licenças e estão relacionadas em `docs/THIRD_PARTY.json`.

Os diretórios `packages/ui/dist` e `packages/tokens/dist` são versionados junto com as fontes. O build do catálogo em `/dist` e os tarballs em `/artifacts` ficam locais. A configuração de hospedagem da instância privada do catálogo não faz parte deste repositório.

A raiz usa `build:showcase` e `build:packages`, sem scripts automáticos de instalação. Isso permite instalar pelo Git sem recompilar a biblioteca em cada projeto. `private: true` impede publicação acidental no npm e permite a instalação pelo Git.

## Usar com ChatGPT e Codex

Inclua a referência a este repositório e esta orientação nas instruções do projeto consumidor:

> Use Thamiel UI Lite na versão instalada. Consulte o catálogo e as receitas pertinentes. Reutilize as APIs públicas e os tokens da biblioteca. Configure a identidade pelo tema e conecte os dados e callbacks ao produto.


## Contribuir

Sugestões, relatos de problemas e pull requests são bem vindos. Veja [Como contribuir](CONTRIBUTING.md) para preparar e verificar uma alteração.
