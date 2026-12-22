# Checklist de homologação do tema de óculos

Evidências da Fase 8, coletadas em 14 de dezembro de 2026. Referência conferida com a [planilha oficial Tray, versão 1.0.16](https://docs.google.com/spreadsheets/d/1GfSCt8wLakjXlLCDa2xHkYvgoivwGBfZt2Evz93X3z0/copy). Antes da submissão, obtenha a cópia vigente, preserve a identificação da versão, transfira as evidências e preencha os itens obrigatórios. As linhas abaixo agrupam cenários que precisam de uma execução própria na loja. [Instruções do checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

## Revisão integrada do refinamento visual

| Área | Evidência local | Aceite na Tray |
| --- | --- | --- |
| Produto | Galeria, variante, kit, abas, JSON-LD e estados de preço e disponibilidade exercitados. A posição da galeria se mantém com e sem JavaScript. | Conferir as imagens por variante, os valores e prazos do simulador de frete e a compra com os formulários nativos. |
| Sacola e checkout | Adição, remoção, nova tentativa após erro, recomendações, totais e foco exercitados com respostas simuladas. Verificado o acesso ao carrinho e ao checkout simulados com JavaScript desativado. | Conferir sessões, quantidades, cupons, descontos, frete e pagamentos em uma loja de teste com cobranças desabilitadas. |
| Institucional e erro | Conteúdos ricos e o layout de erro foram verificados com e sem as fontes locais. As páginas públicas Empresa e Como comprar forneceram a referência de marcação. | Conferir o conteúdo real no tema inativo e reproduzir a falha que aciona o layout do tema. |
| Responsividade e desempenho | O Chromium cobriu 17 cenários entre 320 e 1920 px. O Firefox renderizou a home, a categoria, a busca, o produto, o institucional e o erro a 390 e 1440 px. As medianas locais de LCP e CLS estão registradas no plano. | Repetir com conteúdo real, CDN, Safari, celulares físicos, leitor de tela e aplicativos finais. [Plano do refinamento](plano-refinamento-layout.md) |

## Auditoria do painel Tray

As nove abas foram inventariadas. O rótulo de compra com variação, a rotação e pausa do banner e a exibição de acentos em textos anteriores e novos passaram na prévia da cópia inativa 3644031. As configurações originais foram restauradas. Continuam abertos o teste por toque em celular físico, a rodada de Comunicação, Operação e Ajuda no Studio e os demais cenários de homologação. [Matriz de auditoria](matriz-auditoria-painel-tray.md#reteste-na-prévia-da-cópia-3644031)

## Loja e editor

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Estrutura e chamadas da Tray | A galeria, os detalhes e o Pix usam a inclusão direta do Twig. A prévia do produto não exibe mais o aviso técnico de `snippets/messages.html`. A chamada nativa de avisos continua no layout. | Confirmar a exibição dos avisos em ambiente que forneça o componente e repetir os testes de layout AJAX e de falha. Validar o preço Pix com uma condição ativa na loja de teste. |
| Rótulos, instruções de upload e logo responsiva | O formulário e `current` têm 374 campos. `Default` tem 373 e omite o formato de marcas. A cópia preservou o upload e a troca dos logos de cabeçalho e rodapé, confirmados na prévia. | Confirmar a remoção dos logos já salvos, a restauração do formato padrão de marcas e os limites e tempo de salvamento previstos na planilha. |
| Paleta, faixa de ofertas e campanhas | As três paletas, os 28 overrides da aba Cores e os dois controles de exibição foram conferidos na cópia inativa. A faixa de ofertas exibiu entidades HTML no texto acentuado. | Conferir contraste com conteúdo final, corrigir os acentos e repetir com zero e uma campanha em dados isolados. |
| Links de manual e suporte | Campos HTTPS no editor e fallback do manual via Studio, quando o ambiente fornece o endereço. Links exercitados no Chrome local. | Hospedar o manual HTML, informar o canal oficial de suporte, vincular os dois no Studio e verificar os destinos. |
| Loja demonstrativa | A prévia pública respondeu e o `home.js` servido pelo CDN coincide com a branch. A vitrine usa categorias de eletrônicos, portanto o catálogo demonstrativo de ótica segue pendente. | Preparar o domínio `demo-`, alerta de implementação, bloqueio de pedidos reais, catálogo de óculos, contatos genéricos e conteúdo com direitos de uso. Remover referências comerciais externas da demonstração. Conferir pelo menos duas imagens por produto, preços plausíveis e um produto de cada cenário nativo. |
| Identidade, nome e versão | Nome de trabalho do design: Pimenta Urbana. Versão proposta para o primeiro lançamento comercial: `1.0.0`. | Conferir disponibilidade do nome, exclusividade da distribuição, identidade visual na demonstração e versão final na ficha do tema. |

## Funcionalidades

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Navegação, pesquisa e rodapé | Menu móvel, pesquisa, link do carrinho e menu sem JavaScript exercitados na prévia. Newsletter e selos usam dados da Tray. | Abrir categoria em cada um dos três níveis, testar conta e contato, cadastrar newsletter e conferir selos com pagamentos reais da loja de teste. |
| Home | O banner principal usa os uploads da aba Página inicial. A planilha 1.0.16 exige cadastro nativo dos banners, e a aceitação desse fluxo direto precisa ser confirmada. | Testar o cadastro dos dois formatos no Studio e conferir a aceitação com a Tray. Cadastrar Extra 1 a 12 e rodapé em Loja virtual → Banners da loja ou, no menu anterior, Marketing → Banners. Conferir as vitrines, páginas dinâmicas, notícias e depoimentos preenchidos. Comparar a composição com os protótipos. |
| Logos das marcas | O endpoint público da loja retornou IDs e nomes em duas páginas. | Em Página inicial → Categorias e marcas, escolher algumas marcas, testar os três formatos e salvar. Reabrir o Studio, conferir somente as marcas selecionadas na prévia da home e restaurar um backup que inclua um ID indisponível. |
| Imagens das categorias | O endpoint público da loja retornou a árvore com três níveis. | Em Página inicial → Categorias e marcas → Imagens das categorias, escolher uma subcategoria pelo caminho, anexar a imagem, salvar e reabrir o Studio. Conferir a imagem na prévia com a subcategoria exibida na home e restaurar um backup com um ID indisponível. |
| Categoria e busca | Na réplica, as duas rotas, a busca vazia, as facetas e os parâmetros de busca e ordenação foram exercitados. Na prévia pública, uma busca sem correspondência levou à rota nativa `/sem-resultados-na-busca`. | Aplicar e remover filtros nativos, ordenar e paginar em categoria e busca. Conferir banner, descrição, categoria vazia, comparação quando habilitada e títulos longos. |
| Cards | O card oferece preço, parcelamento, fotos em moldura proporcional e selos condicionais. Selos adicional e de desconto progressivo foram incluídos nesta fase. | Conferir destaque, lançamento, frete grátis, selo adicional e desconto progressivo na vitrine com o recurso ativo. Revisar proporções de fotos, promoção e carregamento abaixo da dobra. |
| Produto | A prévia exibiu detalhe e formulário nativo. Há galeria, abas, frete, avaliações, histórico, vínculos de compra e estados de disponibilidade implementados nas fases anteriores. | Testar produto simples, variação simples e dupla, swatch, troca das imagens, campos adicionais, esgotado, sob consulta, vídeo, brinde, desconto progressivo, promoção, Compre junto e kits com e sem variantes. Conferir compra de múltiplas variações em um clique, avaliações, cálculo de frete, fidelidade, lista, relacionados e histórico. Confirmar preço, pagamento e nome completo. |
| Formas de pagamento do produto | Na prévia, o link abriu uma lista recolhida com nove métodos nativos no Chrome em 390 e 1440 px. Ao abrir um meio, o anterior fechou. As 12 opções da Visa ficaram alinhadas com os valores e as tarifas correspondentes. O endpoint da Tray recarregou as condições ao trocar a variação. | Conferir Pix, parcelamento, juros e total com os meios ativos na loja demonstrativa. Repetir em Safari, Firefox e celular físico. |
| Sacola, carrinho e checkout | Na prévia do tema 3632103, ref. 55, o fluxo da página de produto e da sacola chegou ao carrinho nativo. Com os óculos e SEDEX selecionado, **Continuar** abriu a identificação em desktop e em 390 px pela sessão de teste do painel. [Matriz de reteste](#reteste-do-carrinho-e-checkout) | Confirmar a cotação da camiseta após corrigir as medidas da embalagem e investigar a perda da sessão de teste no retorno ao carrinho. Cobrir vitrine, kits, cupons, descontos e formulários sem JavaScript. |
| Páginas institucionais e falhas | A rota institucional respondeu HTTP 200 com caixa de conteúdo vazia. Uma rota inexistente exibiu a mensagem nativa da Tray com HTTP 200. O layout de falha do tema foi exercitado localmente. | Cadastrar conteúdo institucional com título, listas, tabela e mídia e validar a leitura. Verificar com a Tray o cenário que aciona o layout personalizado de falha. |
| Comunicação e privacidade | No cenário local, o aviso de idade respeitou a prioridade. A mídia incorporada dependeu de escolha e clique e foi removida após bloqueio. | Conferir cadastro real e duplicidade da newsletter, segmentação com contas de teste, política e central aprovadas, aplicativos e tags. Manter a newsletter de rodapé ativa para homologação. |
| Mídia, operação e backup | A auditoria identificou 325 controles elegíveis para o JSON e 49 uploads no fluxo nativo. O teste local confirmou exportação, revisão, cancelamento, aplicação, reversão e validação do arquivo, além da contagem futura. | Confirmar a cobertura do arquivo no Studio, restaurar, salvar na cópia e reabrir. Verificar mídias no fluxo nativo, perfis dos dois lados de 56 rem e contagem com data futura e expirada. |
| Pedido e order bump | A réplica exercitou sacola vazia e link do carrinho sem JavaScript. O POST local de compra preservou o formulário e o destino de teste. | Cobrir adição, remoção, alteração de quantidade, order bump, sessão B2B, erros, frete e checkout de teste com pedidos e cobranças reais desabilitados. |

### Reteste do carrinho e checkout

Testes de 18/12/2026 na prévia do tema 3632103, ref. 55, em navegador Chromium. CEP de destino `01310-100`. A validação terminou na tela de identificação, sem informar dados de cliente, gerar pedidos ou publicar o tema.

| Cenário | Resultado observado |
| --- | --- |
| Óculos de Sol, código 15, em desktop | A página de produto abriu `/checkout/cart`. Com uma unidade, o SEDEX custou R$ 12,87, com prazo de 1 a 3 dias úteis. Após selecionar o frete, **Continuar** abriu `/checkout` e exibiu o campo de e-mail ou CPF/CNPJ na sessão de teste do painel. |
| Alteração de quantidade em desktop | Com duas unidades, o subtotal passou a R$ 300,00, o SEDEX a R$ 14,37 e o total a R$ 314,37. Ao voltar para uma unidade, o subtotal voltou a R$ 150,00, o frete a R$ 12,87 e o total a R$ 162,87. |
| Sacola e checkout em 390 px | **Ir ao carrinho** abriu o carrinho com a sessão de teste. Com SEDEX selecionado, o botão móvel **Continuar** abriu a identificação. |
| Retorno da identificação ao carrinho em 390 px | **Voltar ao carrinho** manteve o frete selecionado, mas o carrinho abriu sem o parâmetro da sessão de teste e exibiu o aviso de loja em implantação. **Continuar** manteve o carrinho nessa tentativa. Reabrir a sessão pelo painel e entrar pela sacola da prévia permitiu avançar. |
| Camiseta P, Azul escuro, variação 5 | Com uma unidade isolada, o carrinho exibiu “Nenhuma forma de envio disponível para este endereço”. O simulador administrativo também não ofereceu modalidades para o mesmo CEP. |
| Remoção pela sacola | Os óculos e a camiseta foram removidos ao fim dos respectivos cenários. A sacola de teste ficou vazia. |

A camiseta e a variação 5 estão cadastradas com 100 g e 100 × 100 × 100 cm. A soma de 300 cm excede o limite de 200 cm dos Correios no Tray Envios, a integração ativa observada no painel. [Limites dos Correios no Tray Envios](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/28673004162971-Como-funcionam-os-fretes-dos-Correios-pelo-Tray-Envios)

- [ ] Pesar e medir a camiseta já embalada, registrar os valores reais no cadastro e repetir a cotação no simulador administrativo, na página de produto e no carrinho da prévia. Com uma modalidade disponível, selecionar o frete e validar o avanço até a identificação.
- [ ] Conferir com a Tray a perda da sessão de teste após **Voltar ao carrinho**. Repetir o percurso com Safari, Firefox e em celular físico.
- [ ] Validar identificação autenticada, endereço, entrega e pagamento em um ambiente de teste apropriado. A rodada atual cobriu somente a chegada ao formulário de identificação.

## Qualidade, navegadores e desempenho

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Refluxo e acessibilidade | No Chrome local, 11 páginas sem transbordamento horizontal a 320, 390, 768, 1024 e 1440 px. Axe WCAG A/AA sem violações nos estados de editor e nas seis páginas auditadas. | Repetir em todas as rotas com conteúdo real, incluindo zoom, navegação em menus e diálogos, leitor de tela, movimento reduzido, ordem/foco visível e validação do HTML emitido pela Tray. |
| Desktop | Verificação funcional desta rodada no Chrome para Linux. A renderização local em Firefox consta como evidência histórica. | Testar as duas versões principais mais recentes de Chrome em PC e Safari em Mac. Registrar Firefox e Edge nos sistemas indicados no guia de compatibilidade e confirmar o enquadramento de Opera desktop na planilha vigente. |
| Mobile | Larguras estreitas em Chromium. | Testar duas versões em dispositivos reais. Cobrir Chrome em Android e iOS, Safari em iOS e Firefox, Edge e Opera em Android e iOS, conforme a planilha. |
| Metadados e dados estruturados | Título e descrição presentes nas rotas consultadas. JSON-LD de produto verificado na prévia e validado localmente em sete estados. A vitrine usa `tray.meta`. | Validar a página de produto no teste de resultados aprimorados. Conferir cobertura de ofertas e crawl em ambiente autorizado para indexação. Manter o gerenciamento de `robots.txt` na Tray. |
| Imagens, links e licenças | Chivo, Montserrat e Source Code Pro acompanham seus arquivos OFL. As caixas de foto têm proporção reservada por CSS e o tema usa carregamento adiado abaixo da dobra em sua marcação. | Conferir as imagens e seus direitos no catálogo demonstrativo, atributos alternativos, as imagens e links externos gerados pela plataforma, as dimensões sinalizadas pelo Lighthouse e os assets do pacote final. |
| Protótipos | Comparação visual em 390 e 1440 px para home, categoria e produto, e em desktop para a sacola. Conferidos cabeçalho, área de campanha, filtros, galeria, informações de compra e posição da sacola. A réplica usa banners e produtos sintéticos e o estado vazio da sacola. | Validar identidade e enquadramento com a mídia final, incluindo campanha, grade de produtos e sacola preenchida no catálogo de ótica. |
| Console e rede | A réplica passou sem exceções JavaScript. Na prévia, a auditoria registrou HTTP 404 nas fontes Chivo e Montserrat e no GET de sacola vazia. As fontes e as licenças estão no repositório. | Conferir a entrega de `css/fonts` pelo CDN, repetir a auditoria e diferenciar respostas esperadas de sacola vazia de erros reais no carrinho. |

### Lighthouse na home da prévia

Lighthouse 13.8.0 em 14 de dezembro de 2026, uma execução por perfil com domínios comuns de analytics bloqueados. O relatório da prévia mede o catálogo e a configuração disponíveis naquele momento. Na réplica local com mídia sintética, os dois perfis obtiveram 100 nas quatro categorias. A evidência usada para submissão deve vir da loja demonstrativa com os ativos, a configuração e os aplicativos finais.

| Perfil | Desempenho | Acessibilidade | Melhores práticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop medido | 99 | 96 | 77 | 69 |
| Meta desktop da planilha | 70 | 90 | 90 | 90 |
| Mobile medido | 71 | 96 | 77 | 69 |
| Meta mobile da planilha | 70 | 60 | 70 | 70 |

A prévia ficou abaixo da meta de melhores práticas em desktop e de SEO nos dois perfis. O Lighthouse apontou restrição de rastreamento, 14 imagens sem dimensões explícitas em cada perfil e respostas 404 em fontes da vitrine e na consulta da sacola vazia. A página geral da Tray indica 60 para desempenho. Neste checklist foi aplicado o mínimo de 70 que consta na planilha 1.0.16. No bloco mobile da planilha, as linhas de melhores práticas e SEO repetem a palavra desktop. O guia de Lighthouse confirma 70 como alvo mobile para essas categorias. [Checklist obrigatório](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio) · [Requisitos de Lighthouse](https://partners.tray.com.br/themes/homologacao/requerimentos/google-lighthouse) · [Navegadores](https://partners.tray.com.br/themes/homologacao/requerimentos/compatibilidade-com-navegadores)

### Roteiro de evidências na loja de teste

1. Registre a versão do pacote, a versão do checklist, o ID do tema inativo, o tipo de plano e os aplicativos elegíveis. Separe as contas de visitante, cliente identificado e, se aplicável, de cada perfil B2B.
2. Preserve uma cópia inativa, baixe o backup do editor e registre as mídias nativas. No Studio, teste configuração vazia, padrão, legado e edição em abas diferentes. Cronometre do clique em Salvar até a confirmação, reabra e compare a vitrine. Repita com texto, várias opções e logo.
3. Registre rota, dispositivo, navegador e versão, perfil, dados de teste, resultado e evidência. Faça o percurso da home ao checkout de teste. Inclua navegação sem JavaScript, leitor de tela, zoom, teclado, movimento reduzido, erros de rede e resultados aprimorados do produto.
4. Restaure os valores e as mídias da versão de teste. Reabra o editor e compare a prévia. A operação avalia e aprova a publicação e eventual retorno à cópia anterior.

## Notas propostas para o primeiro lançamento

Vitrine responsiva para óticas com três paletas, banners configurados no painel da Tray e filtros inteligentes do catálogo. Galeria com fotos de variações, página de produto integrada aos recursos de compra da Tray e sacola com resumo, recomendações e acesso ao checkout.

## Fechamento

- [x] Revisar a planilha oficial e registrar os resultados locais e da prévia pública.
- [ ] Confirmar a entrega das fontes e dos componentes ausentes da prévia. Tratar as pendências de melhores práticas e SEO e repetir os relatórios no destino de homologação.
- [ ] Preparar o ambiente demonstrativo e executar o ciclo completo do editor e da compra.
- [ ] Completar a cobertura real de catálogo, navegador e acessibilidade. Anexar a matriz executada e recolher relatórios de Lighthouse e resultados aprimorados.
- [ ] Hospedar o manual, cadastrar o suporte e aprovar identidade, nome, notas e versão comercial.
- [ ] Preencher os itens obrigatórios na cópia vigente da planilha oficial e preparar o chamado de homologação com os anexos exigidos.
