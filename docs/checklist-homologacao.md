# Checklist de homologação do tema de óculos

Referência de trabalho da Fase 7, conferida com a [planilha oficial Tray, versão 1.0.16](https://docs.google.com/spreadsheets/d/1GfSCt8wLakjXlLCDa2xHkYvgoivwGBfZt2Evz93X3z0/copy). Antes da submissão, obtenha a cópia vigente, preserve a identificação da versão, transfira as evidências e preencha os itens obrigatórios. As linhas abaixo agrupam cenários que precisam de uma execução própria na loja. [Instruções do checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

## Loja e editor

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Estrutura e chamadas da Tray | Arquivos oficiais nas pastas do tema. Twig local compilado. As rotas da prévia retornam os assets e o layout da vitrine. | Conferir o pacote com os arquivos de tema e os snippets nativos habilitados. Testar o layout AJAX e o layout de falha em um cenário da plataforma. |
| Rótulos, instruções de upload e logo responsiva | Os seis campos têm rótulos. O controle orienta dimensão e formato de logo. Os valores padrão e o caminho de imagem foram exercitados localmente. | No Studio, enviar logo horizontal e vertical, trocar a imagem, remover, salvar, reabrir e medir o tempo de salvamento. A planilha define menos de 3 segundos. |
| Paleta, faixa de ofertas e campanhas | Três paletas com seleção de valores fechada, duas opções de exibição e valores padrão. Renderização e fallback verificados localmente. | Alterar cada controle no Studio, salvar, reabrir e conferir na prévia. Verificar a prévia com campanhas ativas e inativas. |
| Links de manual e suporte | Campos HTTPS no editor e fallback do manual via Studio, quando o ambiente fornece o endereço. Links exercitados no Chrome local. | Hospedar o manual HTML, informar o canal oficial de suporte, vincular os dois no Studio e verificar os destinos. |
| Loja demonstrativa | A prévia acessível usa o domínio de desenvolvimento e dados de exemplo. | Preparar o domínio `demo-`, alerta de implementação, bloqueio de pedidos reais, catálogo de óculos, contatos genéricos e conteúdo com direitos de uso. Remover referências comerciais externas da demonstração. Conferir pelo menos duas imagens por produto, preços plausíveis e um produto de cada cenário nativo. |
| Identidade, nome e versão | Nome de trabalho do design: Pimenta Urbana. Versão proposta para o primeiro lançamento comercial: `1.0.0`. | Conferir disponibilidade do nome, exclusividade da distribuição, identidade visual na demonstração e versão final na ficha do tema. |

## Funcionalidades

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Navegação, pesquisa e rodapé | Menu móvel, pesquisa, link do carrinho e menu sem JavaScript exercitados na prévia. Newsletter e selos usam dados da Tray. | Abrir categoria em cada um dos três níveis, testar conta e contato, cadastrar newsletter e conferir selos com pagamentos reais da loja de teste. |
| Home | A prévia mostra categorias e produtos de exemplo. O tema integra vitrine, banners, páginas, depoimentos e notícias. | Configurar os banners em Marketing → Banners e testar Home, Mobile, Extra 1, Extra 2 e rodapé com imagens licenciadas. Conferir as vitrines, páginas dinâmicas, notícias e depoimentos preenchidos. Comparar a composição com os protótipos. |
| Categoria e busca | As duas rotas e o estado de busca vazia foram consultados. Na prévia foi possível enviar uma pesquisa pelo cabeçalho. | Aplicar e remover filtros nativos, ordenar e paginar em categoria e busca. Conferir banner, descrição, categoria vazia, comparação quando habilitada e títulos longos. |
| Cards | O card oferece preço, parcelamento, fotos em moldura proporcional e selos condicionais. Selos adicional e de desconto progressivo foram incluídos nesta fase. | Conferir destaque, lançamento, frete grátis, selo adicional e desconto progressivo na vitrine com o recurso ativo. Revisar proporções de fotos, promoção e carregamento abaixo da dobra. |
| Produto | A prévia exibiu detalhe e formulário nativo. Há galeria, abas, frete, avaliações, histórico, vínculos de compra e estados de disponibilidade implementados nas fases anteriores. | Testar produto simples, variação simples e dupla, swatch, troca das imagens, campos adicionais, esgotado, sob consulta, vídeo, brinde, desconto progressivo, promoção, Compre junto e kits com e sem variantes. Conferir compra de múltiplas variações em um clique, avaliações, cálculo de frete, fidelidade, lista, relacionados e histórico. Confirmar preço, pagamento e nome completo. |
| Sacola, carrinho e checkout | Na prévia foram verificadas abertura, sacola vazia e fechamento por Escape. Cenários com alteração de estado foram simulados localmente na Fase 6. | Efetuar compra de teste a partir da vitrine e do produto, repetir com variantes e kit, validar recomendações, remoção, atualização entre páginas, frete e descontos. Conferir quantidades, totais e checkout nativo. Verificar os destinos de navegação e formulários com JavaScript desabilitado. |
| Páginas institucionais e falhas | A rota institucional respondeu HTTP 200 com caixa de conteúdo vazia. Uma rota inexistente exibiu a mensagem nativa da Tray com HTTP 200. O layout de falha do tema foi exercitado localmente. | Cadastrar conteúdo institucional com título, listas, tabela e mídia e validar a leitura. Verificar com a Tray o cenário que aciona o layout personalizado de falha. |

## Qualidade, navegadores e desempenho

| Requisito | Situação e evidência | Verificação de aceite |
| --- | --- | --- |
| Refluxo e acessibilidade | Chrome testado de 320 a 1440 px. A prévia apresentava extravasamento do crédito nativo em 320 e 390 px. O CSS local passou a quebrar o texto. Axe local sem violações WCAG A/AA nas três paletas, no manual e na página de erro de teste. | Repetir em todas as rotas com conteúdo real, incluindo zoom, navegação em menus e diálogos, leitor de tela, movimento reduzido, ordem/foco visível e validação do HTML emitido pela Tray. |
| Desktop | Verificação funcional em uma versão de Chrome no Linux e renderização local em Firefox. | Testar as duas versões principais mais recentes de Chrome em PC e Safari em Mac. Registrar Firefox e Edge nos sistemas indicados no guia de compatibilidade e confirmar o enquadramento de Opera desktop na planilha vigente. |
| Mobile | Larguras estreitas em Chromium. | Testar duas versões em dispositivos reais. Cobrir Chrome em Android e iOS, Safari em iOS e Firefox, Edge e Opera em Android e iOS, conforme a planilha. |
| Metadados e dados estruturados | Título e descrição presentes nas rotas consultadas. JSON-LD de produto verificado na prévia e validado localmente em sete estados. A vitrine usa `tray.meta`. | Validar a página de produto no teste de resultados aprimorados. Conferir cobertura de ofertas e crawl em ambiente autorizado para indexação. Manter o gerenciamento de `robots.txt` na Tray. |
| Imagens, links e licenças | Chivo, Montserrat e Source Code Pro acompanham seus arquivos OFL. As caixas de foto têm proporção reservada por CSS e o tema usa carregamento adiado abaixo da dobra em sua marcação. | Conferir as imagens e seus direitos no catálogo demonstrativo, atributos alternativos, as imagens e links externos gerados pela plataforma, as dimensões sinalizadas pelo Lighthouse e os assets do pacote final. |
| Console e rede | A navegação automatizada não registrou exceções JavaScript. O Lighthouse reportou GET do carrinho vazio com HTTP 404 e avisos de XHR síncrono nos assets nativos. | Reexecutar após as correções no destino homologável e conferir erros de rede, mobilidade, segurança de links e comportamento da sessão nativa. |

### Lighthouse na home da prévia

Lighthouse 13.8.0, uma execução por perfil. Em 10 de dezembro de 2026. Ordem das métricas conforme a planilha vigente.

| Perfil | Desempenho | Acessibilidade | Melhores práticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Desktop medido | 99 | 96 | 77 | 69 |
| Meta desktop | 70 | 90 | 90 | 90 |
| Mobile medido | 77 | 96 | 77 | 69 |
| Meta mobile | 70 | 60 | 70 | 70 |

O Lighthouse registrou restrição de rastreamento a partir do `robots.txt` da prévia. As verificações de título, meta descrição e contraste passaram nessa medição. Os relatórios assinalaram 14 imagens sem dimensões explícitas. A medição pertence à prévia no momento da coleta e deve ser refeita depois da revisão, com catálogo demonstrativo e em um destino adequado para o teste de indexação. Para a meta de desempenho, foi usado o valor 70 da planilha vigente. [Checklist obrigatório](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio) · [Requisitos de Lighthouse](https://partners.tray.com.br/themes/homologacao/requerimentos/google-lighthouse) · [Navegadores](https://partners.tray.com.br/themes/homologacao/requerimentos/compatibilidade-com-navegadores)

## Notas propostas para o primeiro lançamento

Vitrine responsiva para óticas com três paletas, banners configurados no painel da Tray e filtros inteligentes do catálogo. Galeria com fotos de variações, página de produto integrada aos recursos de compra da Tray e sacola com resumo, recomendações e acesso ao checkout.

## Fechamento

- [ ] Preparar o ambiente demonstrativo e executar o ciclo completo do editor e da compra.
- [ ] Completar a cobertura real de catálogo, navegador e acessibilidade. Anexar a matriz executada e recolher relatórios de Lighthouse e resultados aprimorados.
- [ ] Hospedar o manual, cadastrar o suporte e aprovar identidade, nome, notas e versão comercial.
- [ ] Preencher os itens obrigatórios na cópia vigente da planilha oficial e preparar o chamado de homologação com os anexos exigidos.
