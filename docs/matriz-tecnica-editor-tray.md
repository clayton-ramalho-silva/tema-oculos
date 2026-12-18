# Matriz técnica do editor Tray — Fase 1

Base avaliada: `987483a`, branch `codex/paridade-funcional-editor-tray`. A matriz detalha as 25 capacidades do [plano de paridade](plano-paridade-editor-tray.md). As chaves novas são propostas internas do tema. Os nomes de API, objetos e rotas da Tray serão adotados a partir dos contratos oficiais e da confirmação na loja de teste.

## Seis campos existentes

| Chave | Tipo e padrão em `current` e `Default` | Validação e compatibilidade observadas | Consumidor e teste de aceite |
| --- | --- | --- | --- |
| `logo` | Seleção de arquivo e persistência esperada como caminho de imagem. Padrão `""` | O campo aceita PNG/JPEG na interface, e a prévia testa o tipo do arquivo. Quando vazio ou ausente, aparece o nome da loja. Formato do caminho, validação, persistência e remoção no Studio ainda em aberto. | `configs/settings.html` e `elements/header.html`. Testar envio, troca, remoção e prévia com versões horizontal e vertical. |
| `eyewear_palette` | Seleção `vermelho`, `petroleo` ou `ameixa`. Padrão `vermelho` | Twig aplica classe apenas para as duas paletas alternativas reconhecidas. Valor ausente, vazio ou desconhecido mantém a base vermelha. | `layouts/default.html`, `css/main.css` e amostra no editor. Testar os três estados e um valor inválido. |
| `eyewear_offers_bar` | Seleção `on` ou `off`. Padrão `on` | Apenas `off` oculta por configuração. A faixa precisa de `links.search_offer` para aparecer. Valores antigos inválidos seguem a exibição padrão. | `elements/header.html`. Testar com a rota nativa presente e ausente. |
| `eyewear_home_campaigns` | Seleção `on` ou `off`. Padrão `on` | Apenas `off` oculta por configuração. A seção depende de conteúdo em Extra 1 ou Extra 2. Estado vazio ou legado segue a exibição padrão. | `pages/home.html`. Testar campanha vazia, uma ou duas ativas e configuração desligada. |
| `eyewear_manual_url` | Texto de URL. Padrão `""` | O editor exibe o atalho para HTTPS sem usuário/senha. Em vazio, consulta `theme-docs-url` quando injetado pelo Studio. O fallback foi simulado localmente. | `configs/settings.html`. Testar endereço próprio, valor inválido e fallback do Studio. |
| `eyewear_support_url` | Texto de URL. Padrão `""` | HTTPS sem usuário/senha para exibir o atalho. Em vazio ou inválido, o link fica oculto. | `configs/settings.html`. Testar vazio, HTTPS válido e endereço com credenciais. |

Os seis nomes coincidem entre HTML e JSON. A documentação oficial define o vínculo pelos nomes e admite modelos. O guia lista upload como tipo de controle. O tema usa o seletor HTML `type="file"`, cuja serialização, substituição e remoção precisam ser verificadas no Studio. O fallback de manual depende do suporte do Studio ao mecanismo do Padrão 2.0 e derivados. [Campos do editor](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor/settings.html) · [Modelos de configuração](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/settings-json) · [Link do manual](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor/link-do-manual)

## Contrato para novos controles

- Usar chaves próprias `eyewear_*`, com os seis nomes existentes preservados. Para listas de tamanho definido, preferir slots escalares com números estáveis. Se o Studio persistir coleções ordenadas, decidir o formato a partir do teste. Separar a ordem de apresentação da identidade de cada item e oferecer reordenação por teclado.
- Preferir `select` para valores fechados, com `on`/`off` explícitos para os controles de visibilidade. Campos condicionais mantêm o valor ao serem ocultados. A chave de ativação determina o comportamento da vitrine. Testar troca de modelo nos dois sentidos e salvamento com alterações em abas diferentes.
- Entradas textuais usam escape no destino. URLs recebem validação conforme o uso: HTTPS sem credenciais para atalhos externos, caminhos internos da própria loja quando apropriados e rotas nativas onde elas já existirem. Cores personalizadas aceitam hex de seis dígitos com fallback por token. Limites numéricos, datas e fusos dependem do recurso documentado.
- Manter imagens como referências aos arquivos da loja. Banners, galerias e agenda permanecem no cadastro nativo. As opções editáveis no tema controlam a exibição. Usar validação, instruções de tamanho/formato e fallback em controles de logo e demais imagens elegíveis.
- Usar os botões Salvar e Visualizar da Tray. Caso seja útil exibir a versão, derivar a informação do pacote ou de metadados próprios confirmados na Fase 7. Preservar o tema atual como fallback de configuração. A instrumentação de teste permanece externa ao código de produção.

## Matriz dos controles propostos

Os nomes entre chaves representam slots, grupos ou campos enumerados a definir. Em recursos nativos, as chaves representam preferências de apresentação ou atalhos. A configuração de negócio permanece na Tray.

| Fase e capacidade | Chave ou grupo proposto, tipo e padrão | Fonte e destino | Validação, compatibilidade e aceite |
| --- | --- | --- | --- |
| 2 · Logos e favicon | `logo` existente, `eyewear_footer_logo` como mídia vazia. Favicon por configuração nativa quando disponível. | Editor e cadastro Tray → cabeçalho, rodapé e head. | Prioridade do favicon confirmada. Logo antiga preservada. Testar formatos, troca, remoção e fallback. |
| 2 · Sobre a empresa | `eyewear_about_{summary,label,url}`, textos e URL vazios. | Editor e páginas da Tray → rodapé. | Escape, destino válido e fallback institucional. Testar valores parciais, acentuação e texto longo. |
| 2 · Redes sociais | `eyewear_social_{network}_url`, HTTPS vazio por canal. | Editor → rodapé e atalhos compartilhados. | Validar destino do canal. Testar Instagram, Facebook, TikTok, X, Pinterest, LinkedIn e YouTube. |
| 2 · Cores | `eyewear_color_{group}_{token}`, hex vazio herdando a paleta. | Editor → amostras, tokens globais, cabeçalho, contador, menus, cards, CTAs, newsletter, depoimentos e rodapé. | Valores inválidos mantêm a paleta. Validar contraste, foco e restauração por grupo. |
| 3 · Slide e controle visual | `eyewear_hero_{motion,pause_on_hover,dots_color,arrows_color}`. Movimento manual e cores da paleta como base. | Banners Home/Mobile e galerias Tray → hero e JS da home. | Foto e agenda nativas, pausa por teclado/hover e movimento reduzido. Confirmar quantidade e fallback móvel. |
| 3 · Tarja e benefícios | `eyewear_benefits_mode` com modo atual por padrão, `eyewear_benefit_{slot}_{icon,title,text,url}` vazios. | Banners do painel e controles de benefícios → home. | Exibir apenas dados válidos. Testar modo imagem, itens textuais, destinos e alternativa textual. |
| 3 · Três vitrines | `eyewear_showcase_{slot}_{source,title,limit}`, fonte fechada, título e limite. Dois blocos existentes mantidos e terceiro opcional. | `Products()` e posições de banners → home. | Limites e fontes documentados, sem duplicatas entre vitrines conforme regra aprovada. Testar vazios e composições desktop/mobile. |
| 3 · Marcas e categorias | `eyewear_brands_enabled` desligado, `eyewear_category_display` atual, `eyewear_{brand,category}_slot_{n}` opcional. | `Brands()`, `Categories()` e metadados nativos → home. | Validar IDs e ordem, tratar item retirado e mídia ausente. Testar teclado e lista parcial. |
| 3 · Bloco editorial/parallax | `eyewear_editorial_{enabled,title,text,cta_label,cta_url,motion}`. Desligado, campos opcionais vazios e movimento estático. | Banner nativo e conteúdo do editor → home. | Testar destino, ausência de mídia, estático em mobile e redução de movimento. |
| 3 · Vídeo, notícias e depoimentos | `eyewear_video_{url,title,height}` vazios, `eyewear_home_{news,reviews}_mode` com visibilidade atual. | Provedor aprovado e snippets nativos → home. | Vídeo sob demanda, mídia e depoimentos autorizados, bloco vazio cai no comportamento atual. |
| 4 · Cabeçalho e contatos | `eyewear_header_{contact_mode,search_label,cart_mode}` com opções atuais. `eyewear_contact_{channel,slot,field}` vazio. | `store`, `links` e conteúdo complementar → cabeçalho e sacola. | Validar horários, locais e destinos. Testar falta de contato e carrinho nativo com sacola lateral desativada. |
| 4 · Faixa de ofertas | `eyewear_offers_bar` existente, `eyewear_offer_{text,cta_label,cta_url,bg,text_color}` vazios. | Editor e `links.search_offer` → faixa do cabeçalho. | Fallback para texto/link atuais, contraste e textos longos. |
| 4 · Menu e links extras | `eyewear_menu_{layout,limit,more_label}` com apresentação atual, `eyewear_menu_link_{slot}_{label,url,placement,color}` vazios. | Categorias e páginas nativas mais atalhos → menu. | Limites e posição enumerados. Testar três níveis, navegação sem JS e foco nos submenus. |
| 4 · Atalhos sociais | `eyewear_floating_{whatsapp,instagram,back_to_top}` com padrão atual, `eyewear_social_shortcut_{position,message}` vazio. | Perfis e contatos da loja → componentes compartilhados. | Validar posição, links e acessibilidade. Testar sobreposição com sacola e diálogos. |
| 4 · Rastreio | `eyewear_tracking_mode` com destino nativo, `eyewear_tracking_provider_{slot}` vazio até confirmar o contrato. | `links.orders_tracking` e provedores aprovados → atalhos de atendimento. | Nenhum fluxo externo por padrão. Testar código inválido, indisponibilidade e retorno nativo. |
| 5 · Categoria e busca | `eyewear_listing_{filter_layout,view,comparison,seals,order}`, opções compatíveis com a loja atual. | Busca e filtro Tray → `pages/catalog.html`, `pages/search.html` e snippets. | Manter filtros disponíveis e paginação coerente. Testar filtros, ordenação suportada, selos e comparação nativa. |
| 5 · CTA, economia e temporizador | `eyewear_card_{cta_mode,label,icon,show_savings,show_deadline}` com CTA atual e extras desligados. | Dados públicos de produto → card, CSS e JS. | Respeitar preço e prazo reais. Testar promoções vigentes/expiradas e variantes. |
| 5 · Página de produto | `eyewear_pdp_{reviews,related,share,layout,cta_label,cta_icon,show_deadline}`. Comportamento atual como base. | Helpers e dados de produto Tray → `pages/product.html` e compra. | Preservar configuração nativa e tratar recurso indisponível. Testar produto simples, com variantes, kit e frete. |
| 5 · Catálogo, perfis e orçamento | `eyewear_catalog_{cta_mode,quote_route}`, compra atual e URL vazia. | Tray/B2B e fluxo de orçamento aprovado → preço e CTA da vitrine. | Regras de acesso no servidor. Verificar preço e compra também em API, checkout e dados estruturados. Coletar somente campos necessários ao fluxo autorizado. |
| 6 · Newsletter | `eyewear_newsletter_{title,subtitle,popup_enabled,popup_cta}`, newsletter atual e pop-up desligado. | Cadastro nativo → rodapé e diálogo opcional. | Testar cadastro, erros, frequência e foco. Validar os controles de visibilidade permitidos na homologação. |
| 6 · Privacidade | `eyewear_privacy_{notice_enabled,text,url,action}`, aviso novo desligado e textos vazios. | Política e solução autorizada pela loja → vitrine. | Separar aviso informativo de consentimento. Testar preferências e comportamento dos recursos opcionais quando aplicável. |
| 6 · Aviso, saída e idade | `eyewear_dialog_{kind}_{enabled,title,text,cta,media,audience,frequency}`. Novos diálogos desligados. | Editor e estado de sessão documentado → diálogos próprios. | Validar prioridade, frequência, teclado e mobile. Regra real de acesso por idade depende de mecanismo próprio confirmado. |
| 7 · Otimização por dispositivo | `eyewear_loading_{desktop,mobile}`, perfil atual como padrão. | CSS, assets e scripts opcionais → layouts e vitrine. | Comparar métricas com conteúdo equivalente e confirmar navegação, busca e compra. |
| 7 · Manutenção e lançamento | `eyewear_launch_{enabled,date,timezone,title,text,logo}`. Comunicação nova desligada. | Estado operacional da Tray e bloco de lançamento → vitrine. | Confirmar disponibilidade do modo nativo, data, vencimento, indexação e pedidos. |
| 7 · Backup e restauração | Manifesto de formatos e versão, exportação sob ação do lojista. | Configurações do tema e arquivos elegíveis → pacote local e restauração revisada. | Conferir permissão e operação oficial. Testar origem, revisão, conflitos, estado parcial, reversão e versão inválida. |

[Banners Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/banner) · [Funções de catálogo](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes) · [Links nativos](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/links) · [Filtro inteligente](https://partners.tray.com.br/themes/homologacao/requerimentos/nova-busca-e-filtro-inteligente) · [Pop-up de newsletter](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/popup-de-newsletter)

## Testes executados na Fase 1

| Teste | Ambiente | Resultado |
| --- | --- | --- |
| Correspondência dos seis nomes, opções e rótulos | HTML/JSON do repositório e Chrome local | `current` e `Default` carregaram as seis chaves esperadas. Os campos de abas ocultas entraram juntos em `FormData`. |
| Alteração de paleta, visibilidade e links; acentuação, retorno e troca de modelo | Chrome local, com hidratação de valores pelo teste | Alterações foram lidas do formulário e reabertas no simulador. Acentos foram preservados no valor submetido. Link HTTPS com credenciais ficou oculto. Aplicar `Default` restaurou as opções. |
| Seleção, troca e limpeza de uma logo PNG | Chrome local | Prévia, substituição do arquivo selecionado e limpeza funcionaram. Persistência da mídia no servidor ainda precisa do Studio. |
| Campos condicionais e ordem | Prova isolada com HTML/FormData | Ocultar preservou o valor, desabilitar excluiu o campo e entradas repetidas preservaram a ordem do DOM. O formato aceito pelo Studio segue em aberto. |
| Fallback e compatibilidade dos consumidores | Twig local, trechos reais de layout, cabeçalho e home e objetos Tray simulados | Cinco cenários passaram, incluindo configuração legada vazia, controles desligados, paleta inválida, ameixa e chave futura desconhecida. |
| Acessibilidade das quatro abas | Chrome local a 390 px, axe WCAG A/AA | Sem violações automáticas nos painéis exercitados e sem exceções JavaScript locais. |
| Home pública e acesso administrativo | Prévia e navegador usados em leitura | Home respondeu HTTP 200 com layout do tema. O endereço administrativo apresentou login e a sessão autenticada do Studio não estava disponível. Nenhuma configuração da loja foi gravada. |

### Linha de base e pendências do Studio

O checklist oficial consultado está na versão 1.0.16. O limite de salvamento é inferior a 3 s. A aferição deve ser feita no tema inativo, do clique em Salvar até a indicação de sucesso, com um caso de texto, um de múltiplos campos e um de logo. Reabrir o editor em cada cenário, conferir os valores e comparar a vitrine. Em tema inativo, restaurar os valores iniciais após o teste. [Checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

**Linha de base pública.** Lighthouse 13.8.0 na home da prévia. Resultados em pontos, com LCP e tempo total de bloqueio (TBT).

| Execução | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 99 | 100 | 77 | 69 | 0,8 s | 60 ms |
| Mobile 1 | 47 | 100 | 77 | 69 | 4,3 s | 2.120 ms |
| Mobile 2 | 74 | 100 | 77 | 69 | 2,9 s | 640 ms |
| Mobile 3 | 75 | 100 | 77 | 69 | 2,9 s | 590 ms |

O desempenho móvel variou entre 47 e 75, com mediana 74. A planilha exige pelo menos 70 em desempenho nos dois perfis. As metas desktop de boas práticas e SEO são 90. Para as duas linhas sob o grupo mobile que dizem desktop no próprio texto, a referência de Lighthouse confirma 70 para boas práticas e SEO no mobile. O SEO ficou em 69 nos dois perfis. O Lighthouse identificou restrição de rastreamento na prévia e uma exceção `ReferenceError: theme is not defined` em todas as execuções. A pilha passa pelo jQuery da plataforma. O ponto que define `window.theme` no carrinho e o callback no layout AJAX são candidatos para diagnóstico posterior. Repetir as medições com a versão confirmada e a carga representativa no ambiente homologável. [Google Lighthouse](https://partners.tray.com.br/themes/homologacao/requerimentos/google-lighthouse) · [Checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

**Pendências para o aceite da Fase 1**

1. Confirmar o tema inativo, a versão instalada e uma sessão autenticada com permissão de edição. Identificar plano, apps e recursos B2B disponíveis. A prévia pública responde pela vitrine e deixa esses itens em aberto.
2. Confirmar upload real, substituição, remoção, troca de modelo, UTF‑8, serialização de campos condicionais e restauração da ordem. Medir o salvamento com registro de tempo e resultado da reabertura.
3. Se o Studio aceitar apenas campos escalares, adotar slots fixos e ordem escalar explícita. Se a persistência de mídia for limitada, priorizar o gerenciamento de arquivos e banners no painel da Tray e registrar o comportamento no manual.
4. Confirmar quais dados de versão e manual são fornecidos pelo Studio. Se ausentes, manter o campo de URL configurável já existente e documentar a versão no manual/release.

## Implementação da Fase 2

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Logos e favicon | `logo` existente e `eyewear_footer_logo` opcionais. O logo do rodapé usa caminho PNG/JPEG na pasta `img/` do tema e nome da loja como fallback. O favicon usa Imagens padrões. | Duas prévias de arquivo independentes. Twig renderizou o logo válido e ignorou caminho externo. O teste de layout manteve uma única referência de favicon injetada pela Tray simulada. | Validar caminho armazenado, envio, substituição e remoção no Studio. A URL pública de favicon respondeu com o tipo ICO e corpo vazio. Conferir um ícone cadastrado em sessão autenticada. |
| Sobre a empresa | `eyewear_about_summary`, `eyewear_about_label`, `eyewear_about_url`. Caminho da própria loja ou HTTPS. O texto passa por escape, e `links.company` resolve destino vazio ou inválido. | Texto acentuado e escape HTML, URL relativa com parâmetros e URL externa HTTPS exercitados. | Verificar gravação, reabertura e o destino institucional configurado da loja. |
| Redes sociais | `eyewear_social_{network}_url` para Instagram, Facebook, TikTok, X, Pinterest, LinkedIn e YouTube, com HTTPS e validação de domínio por rede. | Todos os sete canais renderizaram no cenário válido. Domínios semelhantes, credenciais na URL e endereços inválidos ficaram fora do rodapé. | Conferir as URLs reais dos perfis e a reabertura dos campos no Studio. |
| Cores | `eyewear_color_{token}` com 28 valores opcionais. Os oito grupos abrangem geral, cabeçalho, contador da sacola, menu/submenus, produto, newsletter, depoimentos e rodapé. | Três paletas, amostras, formato inválido, contraste abaixo de 4,5:1 e restauração por grupo no Chrome. Twig rejeitou cores inválidas e a vitrine aplicou os valores válidos em 15 pontos verificados. | Validar a persistência com troca de modelo e os componentes nativos de depoimentos e produto com dados reais. |

## Implementação da Fase 3

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Banner principal | `eyewear_hero_{motion,pause_on_hover,dots_color,arrows_color}`. Home/Desktop e Home Mobile nativos, com avanço manual por padrão. | Twig renderizou 11 slides conferidos por variante. O cenário legado manteve avanço manual. | Validar limite real por galeria, links, data de veiculação, ordem e formato emitido no Studio. |
| Benefícios | `eyewear_benefits_mode` e quatro itens com título, texto, ícone e URL. Extra 3/4 para a tarja. | Exercitados texto opcional sem link, destino inválido, duas artes, variante única e helper nativo opaco. | Conferir agenda, arte mobile/desktop e alternativa textual usando banners ativos. |
| Vitrines | `eyewear_showcase_{1..3}_{source,title,limit,media}`. Fontes documentadas, quatro/oito/doze produtos, pares Extra 5/6, 7/8 e 9/10. | Passaram o cenário de três vitrines com produtos repetidos na origem, contagem, títulos, banners e fallback da home anterior. | Confirmar disponibilidade de produtos por filtro e comportamento da galeria com campanha programada. |
| Categorias e marcas | `eyewear_category_*`, `eyewear_brand_ids`, `eyewear_brands_*` e até quinze logos associadas ao ID. Dados de `Categories()` e `Brands()`. | IDs em ordem, duplicados e desconhecidos exercitados, com links de marca codificados. | Conferir retorno real das funções e salvar, substituir e remover imagens das marcas no Studio. |
| Editorial | `eyewear_editorial_*`, Extra 11, logo opcional e movimento ao rolar em telas amplas compatíveis. | A mídia e o destino válido renderizaram. A configuração com URL inválida foi filtrada. | Revisão visual com foto real, zoom, recorte e CSS em toda a matriz de navegadores. |
| Vídeo, notícias e depoimentos | `eyewear_video_*`, `eyewear_home_{news,reviews}_*`, Extra 12 e helpers nativos de conteúdo. | URLs YouTube/Vimeo aceitas em cenários próprios. Endereço de outro domínio e blocos desligados foram omitidos. | Conferir títulos dos helpers nativos, players reais e bloqueios do provedor ou navegador. |

O Chrome local confirmou teclado, rotação, pausa por foco e ponteiro, movimento reduzido, seleção de imagens por tela, filtro de coleção, imagem de marca e abertura do vídeo sob demanda. O cenário com provedor bloqueado conservou o link externo e a página sem JavaScript manteve acesso aos slides e ao vídeo no provedor. A aba Página inicial passou no axe e os 132 campos foram incluídos no formulário local. Larguras de 320 a 1440 px e HTML de editor e manual foram verificados.

[Objeto banner](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/banner) · [Cadastro de banners](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6743567784603-Como-cadastrar-banners-em-sua-loja) · [Vitrines Products()](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes/products) · [Marcas](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes/brands) · [Categorias](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes/categories)

## Implementação da Fase 4

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Cabeçalho e atendimento | `eyewear_header_*` e `eyewear_contact_*`. Em Automático, os dados cadastrados abrem o painel de canais e, sem dados, o modo usa o link nativo. O editor também oferece link direto, painel e ocultação. | Busca com texto próprio, telefone normalizado, dois WhatsApps, e-mail, horário, endereços e Escape com retorno do foco. Carrinho nativo preservou a rota sem renderizar sacola lateral ou compra rápida. | Confirmar canais e endereços após salvar no Studio e fluxo do carrinho e checkout com sessão autenticada. |
| Faixa de ofertas | `eyewear_offers_bar` existente, `eyewear_offer_*` e `eyewear_color_offer_*`. Links customizados válidos ou fallback nativo de ofertas. | Validado destino com parâmetros, fallback em URL inválida, desligamento e cores aplicadas. | Conferir campanha ativa, contraste e destino no tema de teste. |
| Menu | `eyewear_menu_*` e três links `eyewear_menu_link_{1..3}_*`. Esquerda, centro, distribuído ou direita. A quantidade se aplica às categorias, e as restantes ficam em um agrupador. | Ordem antes/depois, cor opcional, três níveis, links inválidos omitidos, teclado e alternativa sem JavaScript. Menu de desktop contido na janela e foco móvel restaurado. | Validar árvore e títulos longos com os dados reais do catálogo e a matriz de navegadores. |
| Atalhos | `eyewear_home_instagram`, `eyewear_instagram_*`, `eyewear_floating_*` e `eyewear_social_shortcut_*`. Usa os perfis da Fase 2 e os contatos da Fase 4. | Reprodução do link do WhatsApp com texto codificado, Instagram válido e inválido, lado dos atalhos e ocultação durante menu, sacola e foco no frete. | Conferir números e perfil reais, cálculo de frete da Tray e eventuais sobreposições com apps. |
| Rastreio | `eyewear_tracking_mode`, `eyewear_tracking_provider_{1..3}_*` e `eyewear_color_tracking_*`. Rastreio nativo ou Meus pedidos como fallback. Até três portais HTTPS com instruções. | Rota nativa, alternativa indisponível, filtros de URL, ausência de campo de código e navegação sem JavaScript verificados. Nenhum código foi enviado a transportadora. | Conferir pedido de teste, destinos autorizados e eventuais integrações de transportadoras que publiquem um contrato de consulta direta. |

O callback de atualização da sacola foi testado antes da inicialização do JavaScript do carrinho e seu evento foi exercitado no fluxo local. A exceção observada no Lighthouse da prévia ainda precisa de verificação após a implantação. [Links da Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/links) · [Portal oficial dos Correios](https://rastreamento.correios.com.br/app/index.php) · [Clique para conversa do WhatsApp](https://faq.whatsapp.com/5913398998672934/?locale=pt_BR)

## Implementação da Fase 5

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Categoria, busca e vitrines | `eyewear_listing_*` e `eyewear_showcase_order`. Layout superior ou lateral, grade ou lista, comparação condicionada ao recurso Tray e ordenações documentadas para vitrines. | Parâmetros do filtro e da ordenação preservados na submissão e paginação. Alternativa sem JavaScript e navegação local de 320 a 1440 px. | Validar um catálogo com combinações de filtros, comparação e múltiplas páginas. |
| Cards e oferta | `eyewear_card_*` e cores opcionais da promoção. CTA, ícones, WhatsApp e mídia de card configuráveis. Economia e prazo limitados a oferta pública vigente de produto simples com data válida. | Ícones por breakpoint, valor de economia, data final, expiração sem recarregar, datas ausentes ou inválidas, início futuro e supressão em variantes exercitados. | Confirmar o formato da data pela Tray e a transição efetiva de preço no fim de uma promoção. |
| Página de produto | `eyewear_pdp_*` controla avaliações, relacionados, alinhamento, indicação, aparência do CTA e prazo. Os helpers de compra continuam responsáveis por variantes, kits, brindes e frete. | CTA de texto e ícone via JS, preservação de nome e valor usados no POST, caminho sem JS, indicação sem identificador de prévia e controles nativos simulados. | Confirmar escolhas com o HTML real do botão, variações, kits, avaliações, social, frete e checkout. |
| Orçamento e perfis | `eyewear_catalog_*` define modo, IDs, rótulo e destino. Os acessos comerciais são configurados na Tray. O editor não coleta CPF, CNPJ ou e-mail para orçamento. | Escopo integral, parcial e IDs inválidos, destino inválido com fallback, card sem compra rápida, preço restrito sem formulário ou oferta JSON-LD e rota nativa de login em casos simulados. | Testar visitante e perfis reais, inclusive acesso direto, conteúdo das APIs, regras B2B, checkout e fluxo do destino de orçamento. |

[Filtro inteligente](https://partners.tray.com.br/themes/homologacao/requerimentos/nova-busca-e-filtro-inteligente) · [Função Products()](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes/products) · [Objeto product](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/product) · [Perfis B2B](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6741358462491-Como-Configurar-a-Lista-de-Pre%C3%A7o-e-Perfil-de-Cliente-no-B2B)

## Implementação da Fase 6

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Newsletter | `eyewear_newsletter_*` personaliza rodapé e pop-up. Ambos enviam `loja`, `name` e `email` a `links.newsletter`. O rodapé fica ativo por padrão e o diálogo, quando habilitado, pode aparecer a partir de 5 s, uma vez a cada 24 h. | Renderização legada, modo somente pop-up, ação nativa ausente, validação de e-mail e POST com respostas simuladas. | Confirmar cadastro e mensagens da Tray para sucesso, duplicidade e falha. Manter o rodapé ativo na homologação. |
| Privacidade e mídia | `eyewear_privacy_*` e `eyewear_color_privacy_*` configuram aviso, links, cores e preferência de vídeos. Com a opção ativa, incorporar vídeo na home requer permissão e clique. A escolha dura até 180 dias e pode ser alterada a qualquer momento. | Fechamento do aviso independente da escolha, links inseguros omitidos, player bloqueado por padrão e removido ao revogar. | Validar textos e links aprovados e conferir cookies, tags e apps da loja com a central de privacidade adotada. |
| Aviso geral e saída | `eyewear_popup_notice_*` e `eyewear_popup_exit_*` configuram frequência e público. O aviso pode usar os banners Extra 1, 2 ou 11. Saída usa o movimento do ponteiro no desktop e pode usar espera de 20 s em telas de toque. | Prioridade, frequência, texto para visitante e cliente simulado, imagem e CTA, colisão com modal e campo ativo e supressão para sessão desconhecida. | Verificar os marcadores de login nativos no tema inativo e a convivência com a sacola e aplicativos instalados. |
| Aviso de idade | `eyewear_popup_age_*` configura mensagem informativa e link de saída. Exibe uma vez por sessão da aba e tem prioridade sobre os outros diálogos. | Fechamento, retorno do foco, prioridade e ausência de pop-up na página de produto. | Revisar a mensagem com a operação. Se houver exigência de restrição de venda por idade, tratar o fluxo com a plataforma. |

[Newsletter Tray](https://partners.tray.com.br/themes/construindo-seu-template/referencias/componentes/popup-de-newsletter) · [Estado de login](https://partners.tray.com.br/themes/construindo-seu-template/referencias/data-attributes/logged-user) · [Funcionalidades obrigatórias](https://partners.tray.com.br/themes/homologacao/requerimentos/funcionalidades) · [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais)

## Implementação da Fase 7

| Controle | Contrato entregue | Evidência local | Pendente na Tray |
| --- | --- | --- | --- |
| Carregamento da home | `eyewear_performance_mobile` e `eyewear_performance_desktop`. Com o perfil ativo, as fontes locais têm preload, blocos opcionais usam renderização sob demanda e o carrossel pausa fora da tela. O perfil desktop desativa o efeito editorial de rolagem. | Perfis comparados em 390 e 1440 px, com prioridade da primeira imagem, navegação manual e vitrine preservadas. | Medir com conteúdo, aplicativos e CDN da loja. Conferir reaproveitamento do preload das fontes pelos estilos no tema inativo. |
| Aviso editorial | `eyewear_operation_*` e `eyewear_color_operation_*`. Aviso de lançamento ou manutenção na home com marca, texto, cores e data fixa em UTC−3. A contagem termina no prazo e o aviso permanece. | Testes de data inválida, ano bissexto, contagem, vencimento e data disponível sem JavaScript. | Confirmar horários e contraste com conteúdo real. Interrupção de vendas segue a operação orientada pela Tray. |
| Backup e restauração | JSON v1 com textos, URLs e seleções do formulário e limite de 256 KB. Revisão prévia, validação integral, aplicação sem submissão automática e reversão da última aplicação, preservando edições posteriores. | Download de 251 valores e restauração numa réplica do editor. Arquivo inválido, versão desconhecida, tamanho, valor incompatível, conflito, cancelamento e reversão exercitados. Envio nativo simulado. | Confirmar valores preenchidos pelo Studio, salvamento, reabertura e prévia em um tema inativo. |
| Mídia e transferência nativa | Fotos e logos mantêm upload nativo. Banners mantêm o cadastro no painel. A Tray documenta duplicar, baixar e transferir o `settings.json` pelo Editar HTML, quando disponível no plano. | Imagem selecionada no formulário preservada ao restaurar. O backup exclui os 18 campos de arquivo e os controles administrativos. | Verificar permissões, arquivos e associação de mídia no tema de destino. Restauração em lote depende do fluxo e das permissões do painel. |

Medições do Lighthouse na réplica da home, com três execuções por combinação de modo e dispositivo. Conteúdo, arquivos de teste e navegador foram iguais nas duas variantes.

| Perfil | Desempenho padrão → otimizado | Bloqueio da thread principal | LCP | CLS |
| --- | --- | --- | --- | --- |
| Mobile | 92 → 92 | 27 → 8 ms | 1,36 → 1,36 s | 0,172 → 0,170 |
| Desktop | 100 → 100 | 0 → 0 ms | 368 → 365 ms | 0,001 → 0,000 |

O modo otimizado reduziu o tempo de bloqueio móvel na réplica. A pontuação mediana de desempenho se manteve. O CLS móvel permaneceu em aproximadamente 0,17. Repetir as medições no tema inativo com o CDN, as imagens e os aplicativos da loja e verificar o deslocamento visual no mobile. [Google Lighthouse](https://partners.tray.com.br/themes/homologacao/requerimentos/google-lighthouse)

[Carregamento da home](https://partners.tray.com.br/themes/construindo-seu-template/otimizar-e-medir/carregamento-na-home) · [Função asset()](https://partners.tray.com.br/themes/construindo-seu-template/referencias/funcoes/asset) · [Transferência de configurações](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6740948430619-Como-atualizar-o-seu-tema-sem-perder-as-configura%C3%A7%C3%B5es) · [Cadastro de banners](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6743567784603-Como-cadastrar-banners-em-sua-loja) · [Orientação sobre interrupção da operação](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/22130373851163-Como-pausar-a-minha-loja)

## Validação integrada da Fase 8

| Fase | Evidência integrada | Aceite na Tray |
| --- | --- | --- |
| 1 · Editor | 269 chaves verificadas nos dois modelos. Configuração vazia, legada e padrão renderizadas. Alterações cruzadas reabertas no simulador. | Salvar, cronometrar e reabrir o Studio, inclusive com arquivos. |
| 2 · Loja e cores | Identidade e paleta aparecem com os valores simulados. Teclado e validação automatizada no editor. | Conferir logos, favicon, contatos, cores e destinos aprovados. |
| 3 · Home e mídia | Comparação visual desktop/mobile, carrossel com imagens distintas por viewport e vídeo condicionado à preferência. | Configurar mídia licenciada e dados da ótica em todas as posições usadas. |
| 4 · Navegação e atendimento | Busca e carrinho permanecem utilizáveis sem JavaScript. A sacola local recebeu a resposta vazia e devolveu o foco ao fechar. | Validar rastreio, atendimento, login e menus com catálogo e sessão reais. |
| 5 · Catálogo e compra | Faceta e ordenação serializadas, busca vazia, produto restrito sem oferta JSON-LD e kit com controle simulado. POST local sem JavaScript. | Testar preços, compra, variantes, kit, order bump, frete e checkout com as configurações e os perfis reais. |
| 6 · Comunicação e privacidade | Prioridade do aviso de idade, Escape e retirada do player quando a escolha passa para bloqueio. | Conferir inscrição na newsletter, segmentação, política, aplicativos e tags. |
| 7 · Operação e portabilidade | Backup de 251 campos aplicado e desfeito em uma segunda réplica, com os perfis de desempenho da Fase 7 documentados. | Salvar, reabrir, validar imagens e repetir comparação de desempenho na loja de teste. |

A [lista de homologação](checklist-homologacao.md) registra a coleta pública de 14 de dezembro, as verificações de acessibilidade e layout, e os requisitos reservados ao ambiente autenticado.
