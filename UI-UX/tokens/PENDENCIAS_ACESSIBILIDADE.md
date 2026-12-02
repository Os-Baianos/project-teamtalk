# Pendências técnicas de acessibilidade — fora da issue #132

Referência: main d2af5a3e65e455e5490ca46ff39a9e4c4b9c1a00.

Em DEV/front-end/src/app/conversas/conversas.module.css, revisar `.digitando`, `.autorNome`, `.citacao strong`, `.citacaoBarra strong`, `.cartaoContato a` e `.encerrarEnquete`: usam laranja como texto. Medir fundos efetivos, inclusive composição de transparências. Usar texto escuro ou azul de link quando adequado, após aprovação da equipe. Critério: 4,5:1 para texto normal, 3:1 para texto grande. Não modificar DEV nesta issue.

Verificar alvos reais dos botões compartilhados (mínimo CSS 32px versus diretriz interna 44px), teclado, leitores de tela, zoom e renderização mobile/desktop. Não declarar conformidade WCAG AA. Registro local; nenhuma issue aberta.
