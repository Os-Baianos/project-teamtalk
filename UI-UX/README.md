# TeamTalk — Design System compartilhado

Issue #132 — proposta aprovada pelo Gil nas etapas 1–4; revisão da Luana pendente.

## Referência ativa
O front-end em `DEV/front-end/src/design/estilos/tokens.css` é a referência da implementação. O handoff compartilhado fica em [tokens/](tokens/README.md). JSON é a fonte estruturada do handoff e CSS é gerado dele. Não importar o handoff na aplicação nem alterar DEV nesta issue.

Gil e Luana consultam o mesmo conjunto. Mudanças comuns exigem concordância dos dois e revisão em PR. As pranchas e documentos anteriores permanecem históricos; divergências funcionais devem ser encaminhadas a Produto.

Tema: #FF9900 primária, #161D26 topo, #006CE0 links/foco, #F5F5F5 fundo. Fonte: Amazon Ember, Helvetica Neue, Roboto, Arial, sans-serif. Alvo de toque do projeto: 44 px; confortável: 48 px. Botão compartilhado tem mínimo CSS de 32 px; verificar renderização. Contraste AA, foco e movimento reduzido são diretrizes, não certificação.

`estilos/tokens.css` passa a importar o CSS compartilhado para compatibilidade com materiais legados. Os demais componentes e estilos históricos não são referência da aplicação atual. Consultar [Gil](Gil/README.md), [Luana](Luana/README.md) e [registro](tokens/REGISTRO_DE_DECISOES.md).

Validação de dependências, contraste e testes: etapa 6. Não há alterações no código DEV.

## Histórico preservado
[Versão integral anterior, fixada no commit de origem](https://github.com/Os-Baianos/project-teamtalk/blob/d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00/UI-UX/README.md). As instruções antigas de integração, tema verde, dimensões e regras funcionais não constituem orientação vigente. O histórico permanece consultável sem reescrever os materiais aprovados.

[Auditoria de dependências](tokens/DEPENDENCIAS.md): cobertura parcial; remoção de cópias bloqueada até verificação integral.
