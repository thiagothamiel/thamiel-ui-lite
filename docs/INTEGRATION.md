# Integração

## Pacotes locais

Na raiz:

```sh
npm ci
npm run build:packages
```

No projeto consumidor:

```sh
npm install /caminho/artifacts/thamiel-ui-lite-0.1.1.tgz
```

O pacote de tokens é opcional quando o consumidor já usa a biblioteca React. Instale `thamiel-ui-lite-tokens-0.1.0.tgz` para usar tokens e funções sem React.

## Importação

```tsx
import { ThemeProvider, Button, TextField } from '@thamiel/ui-lite';
import '@thamiel/ui-lite/styles.css';
```

Importações específicas, como `@thamiel/ui-lite/core`, evitam misturar a API essencial com receitas demonstrativas. O consumidor escolhe roteador, API e gerenciamento de estado.

## Tipografia do catálogo

Para manter a mesma aparência do catálogo, instale as fontes e importe uma vez na entrada da aplicação:

```sh
npm install @fontsource-variable/inter @fontsource-variable/manrope
```

```tsx
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
```

O starter Vite já inclui essas importações. As fontes não são obrigatórias: você pode definir `--th-font` e `--th-font-display` no escopo do tema para usar a tipografia do projeto.

## Projeto existente

Adote uma tela por vez. Envolva a área em ThemeProvider, importe os estilos uma vez e confira conflitos com resets globais do hospedeiro. O catálogo não precisa ser incorporado à aplicação de produção. Inclua `AGENTS.md`, o catálogo e as receitas necessárias no repositório consumidor.

## Portais e sobreposições

Os componentes básicos propagam os tokens aos portais. Ao criar uma composição própria fora da árvore, use ThemeScope. Diálogos controlados precisam manter o elemento que abriu a sobreposição para restauração de foco.

## Renderização no servidor

O núcleo interativo é uma biblioteca cliente. O exemplo em `starters/next` mostra a fronteira de um componente cliente e a importação de estilos. O build de Next não faz parte da verificação automática inicial desta entrega. Confira a versão e o ambiente do produto antes de declarar suporte de produção.

## Dados reais

Troque os dados fictícios por propriedades e callbacks. Autorização, consentimento, persistência, envio, pagamentos e execução de fluxos pertencem à aplicação. Os exemplos não fornecem controles de segurança no servidor.

## Atualização

Fixe uma versão do pacote. Atualize de forma explícita e execute as verificações dos fluxos usados pelo produto. Mudanças de contratos devem vir acompanhadas de notas no changelog.
