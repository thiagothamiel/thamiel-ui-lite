# Temas

```tsx
<ThemeProvider
  initialTheme="oceano"
  initialMode="light"
  initialDensity="comfortable"
  persist={false}
>
  <App />
</ThemeProvider>
```

Temas: `citrus`, `oceano`, `indigo`, `violeta`, `petroleo`, `coral`, `ambar`, `terracota`, `framboesa`, `grafite`.

Modos: `light`, `dark`. Densidades: `comfortable`, `compact`.

`persist` salva a aparência no navegador. O padrão é `false`, para o projeto consumidor controlar a preferência. `useTheme` expõe a aparência atual e os setters. `ThemeScope` replica o contexto visual em uma subárvore. Portais dos controles básicos carregam o tema do contexto de origem.

## Sem React

Importe `@thamiel/ui-lite-tokens/tokens.css` e aplique os atributos:

```html
<main data-th-ui="lite" data-theme="oceano" data-mode="light" data-density="comfortable">
  Conteúdo do produto
</main>
```

O CSS é restrito ao escopo. Os tokens `--th-lite-*` são a origem pública dos aliases `--th-*`. Fontes podem ser substituídas no escopo:

```css
.meu-produto[data-th-ui="lite"] {
  --th-font: Arial, sans-serif;
  --th-font-display: Arial, sans-serif;
}
```

## Exportar

`exportTheme(theme, mode, density)` retorna JSON serializável. `downloadTheme` inicia download no navegador. O showroom também exporta as configurações.

Uma nova paleta exige definir ação, texto sobre ação, fundos, superfícies, bordas, seleção e foco. Sucesso, atenção e erro conservam seu significado. A suíte verifica os pares principais de texto e ação em 20 combinações de tema e modo. Isso não certifica automaticamente todos os estados e gráficos.

## Fontes JSON e geração

As dez paletas e os valores compartilhados agora têm fontes JSON:

| Arquivo | Conteúdo |
| --- | --- |
| [palettes.json](../packages/tokens/src/palettes.json) | ID, nome, descrição e cores `brand`, `action`, `soft` e `accent` das dez paletas |
| [foundation.json](../packages/tokens/src/foundation.json) | Identificação do sistema, tema padrão, cores semânticas dos modos claro e escuro e escalas de espaçamento e raios |
| [index.ts](../packages/tokens/src/index.ts) | API TypeScript existente, resolvida a partir das fontes JSON |
| [themes.generated.css](../packages/tokens/src/themes.generated.css) | Declarações CSS de cores geradas das mesmas fontes |
| [tokens.css](../packages/tokens/src/tokens.css) | Importação do CSS gerado, aliases públicos, tipografia, densidades, sombras e regras de escopo |

Editar os JSON e executar:

```bash
node scripts/generate-tokens.mjs
```

Para verificar se os arquivos gerados correspondem às fontes, sem modificá-los:

```bash
node scripts/generate-tokens.mjs --check
```

O gerador usa apenas APIs de arquivos do Node. Valida IDs, cores hexadecimais de seis dígitos, nomes de tokens e dimensões antes de escrever. A saída é determinística, sem data de geração variável. Arquivos DTCG fora do conjunto esperado são sinalizados para revisão, sem exclusão automática.

As expressões internas como `{palette.brand}` são resolvidas com a paleta escolhida. Os arquivos de intercâmbio recebem valores completos. `palettes`, `spacing`, `radii`, `getPalette`, `themeTokens`, `exportTheme` e `colorContrast` mantêm suas APIs e valores. `ThemeProvider` não foi alterado.

## Intercâmbio DTCG 2025.10

O mesmo comando gera vinte documentos em [packages/tokens/src/dtcg](../packages/tokens/src/dtcg): um por combinação de paleta e modo. Exemplos: `citrus.light.tokens.json` e `oceano.dark.tokens.json`.

O formato segue a estrutura do [Design Tokens Format Module 2025.10](https://www.designtokens.org/tr/2025.10/format/) para os tipos usados nesta entrega:

```json
{
  "color": {
    "action": {
      "$type": "color",
      "$value": {
        "colorSpace": "srgb",
        "components": [0.11372549019607843, 0.3058823529411765, 0.8470588235294118],
        "alpha": 1,
        "hex": "#1D4ED8"
      }
    }
  },
  "spacing": {
    "4": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } }
  },
  "radii": {
    "md": { "$type": "dimension", "$value": { "value": 12, "unit": "px" } }
  }
}
```

Cada documento contém as quinze cores semânticas, treze espaçamentos e cinco raios. Os componentes sRGB são os canais hexadecimais divididos por 255. Metadados de tema, modo e versão ficam em `$extensions` com a chave `com.thamiel.ui-lite`.

`exportTheme` continua retornando a configuração de execução da aplicação. Os documentos DTCG são uma exportação distinta para ferramentas de design e tradução de tokens. Nesta versão, tipografia, sombras e densidade permanecem no CSS e não estão incluídas nesses documentos DTCG.

Na distribuição, `themes.generated.css` precisa acompanhar `tokens.css` no mesmo diretório, e os vinte JSON precisam acompanhar a pasta `dtcg`. As fontes JSON também podem ser distribuídas para permitir inspeção e geração em outras ferramentas.

### Verificação desta migração

As saídas foram comparadas com um snapshot anterior à mudança: vinte resultados de `themeTokens`, quarenta configurações de `exportTheme` e quarenta combinações de declarações CSS, considerando paleta, modo e densidade. Os valores permaneceram equivalentes. Também foram verificados os tipos, canais e dimensões dos vinte documentos DTCG, a suíte de temas existente e o comando global de TypeScript.
