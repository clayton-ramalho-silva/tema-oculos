# Plano de refinamento visual da vitrine

Branch `codex/refinamento-layout` a partir da `main` no commit `2ba2bd0`.

O refinamento segue os protótipos desktop e mobile em `design/` e o [sistema visual Pimenta Urbana](../design/tray_eyewear_design_system.md). A identidade, os dados e os recursos configurados no editor orientam os ajustes. O escopo inclui as quatro páginas do tema, a sacola lateral, os layouts de erro e conteúdo institucional e os componentes que compartilham. A implementação será revisada por fase. O `config.json` fica fora do escopo.

## Fase 1 — Referência visual e componentes compartilhados

- Capturar a versão de partida da home, categoria, busca, produto, sacola e erro em desktop e mobile. Usar catálogo de teste com fotos de óculos em proporções diferentes, nomes curtos e longos, promoções, variantes, produtos indisponíveis e estados vazios.
- Revisar os tokens de espaçamento, largura e tipografia em `css/main.css`. Conferir cabeçalho, menu, busca, botões, links, foco, rodapé e atalhos nas três paletas e com cores personalizadas. Verificar a entrega das fontes já registradas no repositório.
- Revisar o card compartilhado com home, categoria, busca e relacionados. Padronizar proporção da mídia, selos, preço, parcelamento e ação, mantendo as opções de grade/lista, orçamento e disponibilidade.

**Aceite.** Capturas de referência por página e uma lista priorizada de diferenças em relação a `design/`. Componentes compartilhados aprovados nos estados definidos antes dos ajustes específicos.

## Fase 2 — Home

Arquivos principais incluem `pages/home.html`, `css/home.css` e snippets de banner, vitrines, categorias e campanha editorial.

- Ajustar o ritmo entre banner, benefícios, categorias, marcas, vitrines e campanhas. A imagem principal continua de borda a borda, com controles laterais e arte própria de desktop e mobile quando cadastrada.
- Revisar enquadramento das imagens, alinhamento dos títulos e proporções das vitrines. Conferir o fluxo com blocos desligados ou sem mídia e com pop-up, aviso e atalhos ativos.

**Aceite.** Sequências com zero, um e vários banners, conteúdo com e sem blocos opcionais e layout sem rolagem horizontal. Comparar com os protótipos de home e verificar impacto no carregamento da primeira imagem.

## Fase 3 — Categoria

Arquivos principais incluem `pages/catalog.html`, `css/listing.css` e os snippets de listagem e filtros.

- Dar hierarquia ao título, à descrição e ao banner de categoria. Organizar contagem, ordenação e filtros aplicados junto da grade. Revisar densidade, recorte de fotos e alinhamento de preços e ações entre cards.
- Conferir o painel lateral ou superior no desktop e a abertura de filtros no celular. Priorizar atributos de ótica, como formato e cor, quando existirem no catálogo. A organização por formato, largura e outros atributos da Warby Parker é referência de navegação. [Categoria da Warby Parker](https://www.warbyparker.com/eyeglasses/women?page=1)

**Aceite.** Categoria populada e vazia, título longo, filtros em ambas as posições, combinação e remoção de facetas, ordenação, paginação e comparação quando ativa. [Busca e filtro inteligente da Tray](https://partners.tray.com.br/themes/homologacao/requerimentos/nova-busca-e-filtro-inteligente)

## Fase 4 — Busca

Arquivos principais incluem `pages/search.html`, `css/listing.css` e o snippet compartilhado de listagem.

- Destacar o termo pesquisado, a contagem e as ações de filtro e ordenação. Reaproveitar a grade de categoria e garantir legibilidade de termos longos, acentos e resultados com poucos itens.
- Projetar estados distintos para busca sem correspondência e filtros sem combinação. Dentro da rota controlada pelo tema, oferecer nova busca, limpeza de filtros e acesso a categorias quando os destinos estiverem disponíveis. Confirmar o comportamento da rota vazia nativa da Tray antes de propor mudanças nela. [Referência para busca sem resultados](https://baymard.com/research-articles/no-results-page)

**Aceite.** O termo e os filtros persistem ao ordenar e paginar. Os estados vazios mostram uma ação apropriada sem alterar o mecanismo nativo.

## Fase 5 — Produto

Arquivos principais incluem `pages/product.html`, `css/product.css` e snippets de galeria, compra e detalhes.

- Refinar a relação entre galeria e bloco de compra no desktop. No celular, definir uma sequência clara para fotos, título, preço, variantes, ação e frete. Conferir miniaturas, selos, opções longas e feedback de seleção.
- Organizar detalhes, medidas disponíveis, avaliações e relacionados. Ajustar hierarquia e distâncias nos estados esgotado, sob consulta, preço restrito e orçamento, usando os formulários nativos existentes.

**Aceite.** Produto simples, variante, kit e indisponível com galeria, compra e frete operáveis. Conferir nomes longos, dados estruturados, toque e ordem de foco depois de qualquer ajuste de marcação.

## Fase 6 — Sacola lateral e passagem ao carrinho

Arquivos principais incluem `elements/snippets/cart.html` e `css/cart.css`. Seguir o protótipo de sacola em `design/`.

- Revisar a leitura de miniatura, nome, variante, quantidade e preço. Reservar espaço previsível para o total e a ação principal. Refinar estados vazio, carregando, erro e recomendações.
- Conferir rolagem e área útil no celular, Escape, devolução do foco e convivência com menu, banners flutuantes e pop-ups. No carrinho e checkout nativos, validar a continuidade de navegação, totais e ações de compra.

**Aceite.** Abrir, fechar, adicionar e remover itens e chegar ao carrinho de teste com os valores esperados. O rodapé da sacola e os controles permanecem alcançáveis com zoom e teclado.

## Fase 7 — Páginas institucionais e erro

Arquivos principais incluem `layouts/default.html`, `layouts/error.html` e os estilos compartilhados.

- Definir largura de leitura e ritmo para títulos, parágrafos, imagens, tabelas e links nas páginas institucionais. Conferir os limites da marcação gerada pela Tray antes de aplicar estilos.
- Refinar o contraste, o espaçamento e a ação de retorno na página de erro. Conferir o comportamento com fontes locais indisponíveis.

**Aceite.** Uma página institucional com conteúdo longo e uma página de erro passam pelos testes de legibilidade, refluxo e navegação.

## Fase 8 — Revisão integrada

- Repetir as capturas com o mesmo catálogo e comparar o antes e depois. Cobrir 320, 390, 768, 1024, 1440 e 1920 px, com atenção aos pontos de quebra já utilizados. Validar teclado, foco, contraste, zoom, movimento reduzido e os fluxos essenciais com JavaScript desativado.
- Repetir testes no tema inativo quando houver acesso autenticado e catálogo representativo. Comparar LCP e CLS com conteúdo equivalente e registrar diferenças de navegador, problemas de mídia e pendências de homologação.
- Entregar por fase os arquivos alterados, as evidências, as limitações e os pontos que ainda precisam de decisão. [Consistência e funcionalidade na Tray](https://partners.tray.com.br/themes/homologacao/requerimentos/consistencia-e-funcionalidade) · [Checklist do projeto](checklist-homologacao.md)

## Resultado da Fase 1

- A referência visual compara a home, categoria, busca, produto, sacola, página institucional e erro a 390 e 1440 px. As capturas usam um catálogo sintético de óculos com imagens de proporções distintas. Os resultados documentam o tema em réplica local.
- Os cards agora compartilham as mesmas regras de imagem, preço, estados e alinhamento dos botões. As variações de lista, retrato, compra rápida, orçamento e disponibilidade foram preservadas.
- O cabeçalho acompanha a ordem visual de foco em desktop e mobile, preservando o foco na busca ao redimensionar. O botão de busca mantém contraste com o campo mesmo quando a cor do cabeçalho é escura. O menu e o rodapé aproveitam as cores de texto personalizadas sem exigir uma segunda configuração de cor.
- O Twig compilou 63 templates e substitutos. No Chromium, as rotas principais e as variações foram verificadas entre 320 e 1920 px. Teclado, retorno do foco, busca sem JavaScript, menu, sacola, estados de compra e alinhamento dos botões por linha passaram. O axe deixou de apontar os problemas de contraste do menu e do rodapé na configuração escura testada.

### Diferenças prioritárias e pendências

| Prioridade | Área | Próxima verificação |
| --- | --- | --- |
| 1 | Home | Conferir o resultado da Fase 2 com as artes definitivas e os blocos reais da loja. |
| 2 | Categoria e busca | Conferir os refinamentos das Fases 3 e 4 com o catálogo, os filtros reais e os dois destinos da busca. |
| 3 | Produto | Homologar o resultado da Fase 5 com as variantes, o frete e os formulários reais da Tray. |
| 4 | Sacola, institucional e erro | Homologar as Fases 6 e 7 com sessão, conteúdo e respostas reais da Tray. |
| 5 | Fontes e homologação | No CDN consultado para a prévia, Chivo e Montserrat retornaram HTTP 200. Source Code Pro retornou 404. Conferir a entrega da fonte e validar os estados reais em um tema inativo com catálogo de ótica. |

## Resultado da Fase 2

- A home aproxima os benefícios do banner, usa imagens quadradas e inteiras nas categorias e alinha títulos, links e vitrines. A vitrine usa rolagem lateral em telas menores e grade de quatro colunas no desktop. As campanhas em dupla ganham quadros da mesma proporção no desktop, e os blocos institucionais são organizados em painéis.
- O carrossel continua de borda a borda, com controles laterais quando há mais de uma arte. A apresentação sem arte também ocupa toda a largura. O carregamento prioriza a primeira imagem da tela atual e as imagens seguintes usam carregamento sob demanda.
- A renderização Twig estrita e os testes no Chromium passaram com uma réplica local. Foram cinco cenários da home em oito larguras, de 320 a 1920 px. A página passou sem rolagem horizontal, com zero, um e vários banners e estados com e sem mídia. A navegação por setas, os filtros de coleção, o aviso, o pop-up, o atalho de voltar ao topo e o desbloqueio do vídeo após consentimento foram verificados. Com JavaScript desativado, os banners e os produtos continuaram disponíveis. O axe não apontou violações nas verificações de 390 e 1440 px.
- As capturas antes e depois usam o mesmo catálogo e as mesmas artes de teste. A homologação segue pendente em um tema inativo da Tray, com as artes e o catálogo da loja, conferência em celulares reais e medição de LCP e CLS com o CDN da plataforma.

## Resultado da Fase 3

- O título, a descrição e o total seguem a hierarquia dos protótipos de categoria. O banner cadastrado mantém a proporção da arte. Os formatos ficam em uma faixa rolável nas telas estreitas, e os filtros de cor ganham prioridade quando retornados pela Tray.
- A barra reúne a quantidade exibida, o total de filtros ativos, a limpeza e a ordenação. O painel lateral fica compacto em telas largas, e a posição superior organiza os grupos ao longo da largura disponível. A grade larga usa três colunas, como no protótipo de categoria, com alinhamento dos preços e botões nos cards testados.
- A renderização Twig estrita passou. O Chromium cobriu sete cenários de categoria e duas verificações de regressão da busca em nove larguras de 320 a 1920 px, sem rolagem horizontal na página. O teste local verificou a abertura dos filtros por teclado, a combinação e a remoção de filtros, os parâmetros de ordenação e paginação e os links de comparação. A aplicação de filtros e a ordenação também foram verificadas com JavaScript desativado. O axe não apontou violações na listagem com o painel lateral ou superior auditado a 390 e 1440 px.
- Os testes usaram catálogo e respostas simuladas. Falta homologar no tema inativo com o catálogo real, conferir as contagens e combinações, a persistência nas páginas nativas e o fluxo completo de comparação. [Novo Filtro Inteligente da Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/novo-filtro-inteligente)

## Resultado da Fase 4

- A busca destaca o termo e a contagem e reaproveita a grade e os controles da categoria. O formulário de filtros continua enviando o termo, a ordenação e as facetas à Tray. [Objeto de busca da Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/search) · [Novo Filtro Inteligente](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/novo-filtro-inteligente)
- No template editável, a busca sem correspondência oferece uma nova pesquisa com o termo anterior preenchido e atalhos para categorias disponíveis. O estado sem combinação de filtros permite limpar a seleção mantendo o termo ou voltar ao campo de busca. A entrada sem termo orienta a primeira pesquisa.
- A renderização Twig estrita passou. O Chromium verificou dez cenários da busca e uma regressão da categoria em nove larguras de 320 a 1920 px, sem rolagem horizontal na página. Os testes com dados simulados conferiram a persistência do termo e das facetas ao ordenar e paginar, a limpeza mantendo o termo, o foco ao alterar a busca e o reenvio da pesquisa sem JavaScript. O axe não apontou violações nos quatro estados auditados a 390 e 1440 px.
- A busca pública sem correspondência redirecionou para `/sem-resultados-na-busca`, com HTTP 200 no destino. O refinamento dos estados vazios foi aplicado em `pages/search.html` e nos seus componentes. Na homologação do tema inativo, falta testar o conteúdo e os destinos reais, incluindo a paginação nativa e a experiência da rota de redirecionamento.

## Resultado da Fase 5

- A galeria é quadrada no celular e mantém o produto inteiro dentro da moldura. As miniaturas ocupam uma faixa abaixo da imagem no celular e uma coluna lateral no desktop. A largura da imagem principal fica reservada desde a primeira renderização, inclusive antes da inicialização da galeria.
- O bloco de compra dá mais destaque ao preço, à ação nativa e ao simulador de frete. A apresentação dos estados esgotado, sob consulta, preço restrito e orçamento foi refinada. As abas mantêm o conteúdo cadastrado, as medidas disponíveis e as avaliações. O contêiner do compartilhamento nativo agora expõe um grupo nomeado.
- Na réplica foram verificados produto simples, variante com imagem própria e retorno à imagem base em falha, kit, indisponibilidade, JSON-LD e abas por teclado. A homologação precisa incluir as respostas do simulador de frete e os formulários reais da Tray. [Funcionalidades exigidas pela Tray](https://partners.tray.com.br/themes/homologacao/requerimentos/funcionalidades)

## Resultado da Fase 6

- A sacola diferencia o nome, a variante, os detalhes adicionais, a quantidade e o valor da linha. O rodapé dá prioridade ao subtotal e à ida para o carrinho. Em telas baixas, toda a sacola pode rolar para manter os itens e as ações alcançáveis.
- Foram verificados carregamento, sacola vazia, erro e nova tentativa, recomendações, adição, remoção, fechamento com Escape, retorno de foco e passagem ao carrinho e checkout de teste. Os totais foram calculados com o preço e a quantidade devolvidos pela API simulada. A mudança de quantidade, os cupons, o frete e os descontos continuam disponíveis no carrinho da Tray. [API da sacola da Tray](https://partners.tray.com.br/themes/construindo-seu-template/apis-disponiveis/carrinho-de-compra)

## Resultado da Fase 7

- Foram conferidos os contêineres `.is-custom-page`, `.page-title` e `.board_htm` no HTML público de Empresa e Como comprar. O estilo de leitura cobre esses contêineres e a rota `company`, com largura de texto limitada, imagens responsivas e rolagem contida para tabelas largas. O layout de erro oferece um retorno direto à página inicial.
- Conteúdo institucional longo, tabela, imagem, links, retorno da página de erro e fontes indisponíveis foram verificados localmente. Falta disparar o layout de falha em um cenário real da Tray e conferir os conteúdos institucionais com o tema inativo. [Objeto de páginas da Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/pages)

## Resultado da Fase 8

- A réplica local passou em 17 cenários no Chromium entre 320 e 1920 px. O axe não apontou violações nas 14 auditorias a 390 e 1440 px. O Firefox renderizou as seis páginas principais sem rolagem horizontal nas mesmas duas larguras. Os testes incluem teclado, movimento reduzido, refluxo de uma janela de 768 × 780 px a 200% de ampliação simulado em 384 × 390 px, convivência da sacola com atalhos flutuantes e acesso ao carrinho e ao checkout simulados com JavaScript desativado.
- As capturas comparam a base da `main` e o tema refinado com o mesmo catálogo de teste. A tabela registra a mediana de três carregamentos por perfil em servidor local, com contextos novos de Chromium.

| Página | Largura | LCP antes → depois | CLS antes → depois |
| --- | --- | --- | --- |
| Home | 390 px | 148 → 132 ms | 0 → 0 |
| Home | 1440 px | 204 → 180 ms | 0,0011 → 0,0011 |
| Produto | 390 px | 152 → 156 ms | 0 → 0 |
| Produto | 1440 px | 152 → 208 ms | 0,183 → 0,002 |

- A homologação segue pendente no tema inativo da Tray. Repetir as métricas com CDN, mídia e aplicativos finais, conferir Safari e celulares reais, e executar os fluxos de pagamento e frete com contas de teste. [Checklist de homologação](checklist-homologacao.md)
