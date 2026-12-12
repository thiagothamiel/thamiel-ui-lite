# Direção visual

Nome oficial: **Thamiel UI Lite**. Referência: site e plataforma Brevo, observados em 12 de dezembro de 2026. As ilustrações, os textos demonstrativos e as composições deste projeto são próprios.

## Princípios

1. Sites apresentam uma narrativa. Plataformas organizam tarefas. Compartilham a mesma linguagem, com densidades diferentes.
2. Marca, ação principal, ação contextual, seleção e feedback têm papéis separados.
3. A navegação usa superfícies suaves. O trabalho principal ocupa uma superfície neutra.
4. As áreas de marca recebem texto escuro com contraste adequado, inclusive no modo escuro.
5. Imagens de produto são composições de elementos reais da biblioteca. Ilustrações de contorno acompanham os tokens.
6. Dados do showroom são fictícios. As interfaces que dependem de serviços externos identificam a demonstração.
7. Estados de primeiro uso, ausência de registros, busca sem resultado e erro devem explicar a próxima ação.

## Tipografia

Manrope para títulos e Inter para interface. Os arquivos de fonte são opcionais no pacote. Fonte, tamanho e entrelinha devem ser preservados ao compor novas telas, com preferência por corpo de 16 px e rótulos de 14 px. Microtexto em miniaturas de produto é ilustrativo, não conteúdo operacional.

## Composição

Marketing usa títulos amplos, espaço e alternância entre texto, produto, comparação e formulário. Plataformas usam AppShell, PageHeader, Toolbar e o padrão específico da tarefa. Configurações têm menu secundário. Editores separam ferramentas, canvas e propriedades.

## Cor e forma

Evitar cores de marca fixadas no componente. Usar `--th-brand`, `--th-action`, `--th-accent`, `--th-text`, `--th-muted` e os demais papéis. Bordas são discretas. Raios acompanham o tamanho do elemento, sem transformar todos os blocos em cartões iguais.

## Revisão

Conferir telas completas, textos longos em português, estados e larguras diferentes. Contraste automático não substitui leitura visual, teclado, foco e revisão da tarefa.


## Foco na navegação

O cabeçalho, a barra lateral da plataforma e os seletores de tema não devem apresentar contorno retangular colorido ao clicar, trocar de tema ou restaurar foco. O foco por teclado usa uma linha inferior neutra e fundo suave. Em modo de cores forçadas, preservar o indicador nativo de alto contraste. Os demais controles mantêm seu foco acessível.
