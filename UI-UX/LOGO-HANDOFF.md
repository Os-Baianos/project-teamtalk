# TeamTalk — logo e handoff

Issue: #345

## Arquivos
- `teamtalk-logo-color.svg`: assinatura horizontal colorida, indicada para superfícies claras.
- `teamtalk-logo-monocromatico.svg`: assinatura branca de uma cor, indicada para a barra superior `#161D26` e outras superfícies escuras.
- `teamtalk-simbolo.svg`: símbolo isolado para espaços compactos.
- `favicon.svg`: versão simplificada do símbolo para favicon.

## Conceito
O símbolo parte da referência já usada na barra superior: um balão de conversa com a letra “T”. A geometria mantém a proporção da marca já presente no projeto; o desenho não reproduz marcas de terceiros.

## Cores e tipografia
A versão colorida usa a paleta ativa dos tokens compartilhados em `UI-UX/tokens/`:
- Laranja primário: `#FF9900` (`--cor-primaria`).
- Grafite: `#161D26` (`--cor-topo`).
- Branco: `#F9F9FA` (`--cor-topo-texto`).

O wordmark usa a família tipográfica do design system: Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. Não há fonte proprietária incorporada.

## Fundos e contraste
- Fundo claro: usar `teamtalk-logo-color.svg`; texto grafite sobre fundo claro.
- Fundo escuro: usar `teamtalk-logo-monocromatico.svg`, em branco.
- Símbolo colorido: o laranja é contornado em grafite; a letra T também é grafite.
- Não usar o wordmark grafite sobre fundo escuro nem a versão branca sobre fundo claro.
- A verificação WCAG AA final deve ocorrer na aplicação renderizada; as cores e os contornos aqui descritos não substituem testes no tamanho e no fundo efetivos.

## Tamanho mínimo
- Assinatura horizontal: 130 px de largura.
- Símbolo isolado: 24 × 24 px em interface.
- Favicon: 16 × 16 px mínimo; recomendado 32 × 32 px.

## Área de proteção
Manter margem livre mínima equivalente a 1/4 da altura do símbolo em todos os lados. Não encostar textos, controles, bordas ou outros elementos nessa área.

## Integridade
- Preservar proporções e viewBox.
- Não esticar, inclinar, rotacionar ou adicionar sombras.
- Não substituir as cores por tons locais: a paleta deve acompanhar os tokens compartilhados.
- Não criar variantes paralelas sem alinhamento entre Gil e Luana.

## Estado da revisão
Proposta atualizada para os tokens ativos. A revisão do Gil e a integração do Ace ainda são necessárias antes de declarar a identidade aprovada e aplicada no front-end.
