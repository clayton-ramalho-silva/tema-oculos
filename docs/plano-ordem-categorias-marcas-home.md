# Imagens e ordem dos blocos da home

## O que já existe

- Em **Página inicial → Categorias e marcas**, o tema usa o catálogo da Tray para obter nomes e destinos. A lista de IDs controla quais itens aparecem e em que ordem aparecem dentro da seção.
- **Logos das marcas** já é uma seção separada no editor. Ela permite associar até 15 logos a marcas pelo ID. A proposta é deixar esse cadastro mais fácil de encontrar junto das opções de marcas e preservar os vínculos existentes.
- A home já usa a primeira imagem da categoria quando ela está disponível no catálogo. O editor ainda precisa oferecer uma imagem específica para a home. [Categorias com imagens](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/menu-de-categorias-com-imagens) · [Menu de marcas com imagens](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/menu-de-marcas)

## Fase 1 — Imagens de categorias e logos de marcas

- Agrupar seleção, alinhamento e upload de cada tipo de mídia em **Categorias e marcas**. Cada vínculo terá ID do catálogo e upload de imagem ou logo. Oferecer até 15 posições para categorias e manter as 15 de marcas.
- Para categorias, dar prioridade à imagem cadastrada no editor da home, seguida pela imagem do catálogo e pelo ícone padrão. Para marcas, exibir a logo configurada e manter o nome e o link de busca da marca disponíveis.
- Reutilizar as chaves existentes dos logos de marcas. A lista de IDs continua decidindo quais itens aparecem. O upload personaliza a mídia de um item escolhido. [Editor de temas da Tray](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor/settings.html)

**Aceite.** Conferir um cadastro antigo de logo, categorias com imagem da Tray ou com imagem do editor e itens sem mídia, em desktop e celular.

## Fase 2 — Ordenar blocos com setas

- Adicionar **Ordem dos blocos** à aba **Página inicial**. Exibir **Categorias**, **Marcas**, **Vitrine 1**, **Vitrine 2** e **Vitrine 3** em uma lista. Cada linha terá botões **Subir** e **Descer**, acessíveis pelo teclado e desativados quando o bloco alcançar o início ou o fim.
- Cada clique troca a posição com o bloco vizinho. A lista anuncia a nova posição e inclui **Restaurar ordem padrão**. A configuração será gravada junto com o tema usando o botão **Salvar** da Tray.
- A ordem inicial será **Categorias → Marcas → Vitrine 1 → Vitrine 2 → Vitrine 3**. Para o exemplo solicitado, mover **Marcas** para **Categorias → Vitrine 1 → Vitrine 2 → Marcas → Vitrine 3**.
- Renderizar os blocos na ordem gravada pelo Twig, de modo que a sequência visual, a leitura e a navegação por teclado correspondam. Banner principal, benefícios e conteúdo editorial ficam fora da lista. O par de campanhas segue ligado à posição da Vitrine 1, como no layout atual.
- Se um bloco estiver desativado ou vazio, a home o omite e mantém a posição configurada para quando voltar a aparecer. A lógica de seleção de produtos das vitrines preserva a prioridade atual de remoção de duplicatas. Configurações antigas ou incompletas recuperam a ordem padrão para as posições ausentes.

**Aceite.** Mover marcas para depois da Vitrine 2, manter categorias antes da Vitrine 1, restaurar a ordem padrão e conferir a sequência com uma vitrine desativada.

## Fase 3 — Validação na Tray

- Validar a lista e os controles por teclado e toque. Conferir nomes, imagens, logos e destinos em desktop e celular.
- No tema inativo, salvar, reabrir o editor e visualizar a home. Conferir a persistência da ordem, dos uploads e dos cadastros atuais.
- Cobrir ordens personalizadas, blocos vazios e configurações antigas. Conferir os limites de upload e o comportamento ao remover uma imagem personalizada.
