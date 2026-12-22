# Plano de auditoria do painel do tema Tray

Escopo: as nove abas do editor do tema de óculos e o efeito de cada configuração na loja. A referência de homologação é a prévia do tema **3632103, ref. 55**. Usar uma cópia inativa quando o teste exigir salvar valores temporários ou enviar arquivos. Preservar `config.json`, a loja publicada e o checkout em produção. [Documentação oficial do editor Tray](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor)

## Triagem inicial do código

| Situação | Evidência e verificação seguinte |
| --- | --- |
| Divergência confirmada no tema padrão | O formulário e `current` têm 374 chaves. `Default` tem 373 e omite `eyewear_brands_format`. O Twig assume `name_logo`. Conferir no Studio como o formato se comporta ao aplicar o padrão e ao reabrir uma configuração antiga. |
| Cobertura documental a atualizar | O checklist registra verificações anteriores com 269 nomes no editor e 251 campos em um backup. Medir novamente antes de atualizar a documentação. A cobertura de backup depende do tipo de campo e uploads têm fluxo próprio. |
| Controles relacionados em abas diferentes | A exibição da faixa fica em **Vitrine** e os textos, a chamada e as cores ficam em **Navegação**. A campanha extra também tem controles em **Vitrine** e **Página inicial**. Verificar precedência, dependências e se o editor explica o efeito de cada controle. |
| Persistência e integrações pendentes | O checklist já aponta uploads no Studio, vínculos por nome de marcas e categorias, restauração de backup, URLs de ajuda e testes com o catálogo de demonstração. Revalidar na versão atual. |
| Verificações estáticas aprovadas | JSON válido, 374 nomes únicos, sem IDs duplicados e sem destinos ausentes nos rótulos e nas referências ARIA estáticas. Os 44 campos de cor estão marcados para o seletor do editor. O JavaScript embutido passa em `node --check`. Confirmar comportamento real no Studio. |

## Fase 1 — Inventário e navegação do editor

- Montar uma linha por campo ou ação, incluindo botões, atalhos e campos condicionais. Registrar aba, item, rótulo, `name`, tipo, valor padrão, destino no tema, dependência nativa, cenário de teste e evidência. Campos repetidos recebem uma linha por posição.
- Cruzar `configs/settings.html` e `configs/settings.json` com os consumidores em Twig, CSS e JavaScript. Conferir opções, valores legados, limites, obrigatoriedade, fallback, dependências entre abas e controles com efeitos sobrepostos.
- No Studio, percorrer as nove abas e testar subabas verticais, acordeões e ícones, largura do painel, ordem de foco, teclas de direção, estados vazios e acesso aos comandos nativos **Salvar** e **Visualizar** em desktop e mobile. Começar com inspeção sem gravação.
- **Aceite.** Todos os controles têm destino e cenário de teste identificados. Divergências e itens sem efeito confirmado ficam registrados com passos de reprodução.

## Fase 2 — Minha loja, Cores e Vitrine

| Aba | Itens e cenários |
| --- | --- |
| Minha loja | Logo do cabeçalho e do rodapé: enviar, trocar, remover, reabrir, verificar proporção e fallback para o nome. Ícone da aba: conferir orientação e integração nativa. Sobre a empresa: conferir resumo, rótulo e link. Redes sociais no rodapé: testar Instagram, Facebook, TikTok, X, Pinterest, LinkedIn e YouTube individualmente, com URL válida, vazia e inválida. |
| Cores | Testar paleta padrão, Petróleo e Ameixa. Conferir cada seletor e a ação **Herdar** nos grupos Geral, Cabeçalho, Contador da sacola, Menu e submenus, Preços e botões de produto, Newsletter, Depoimentos e Rodapé. Confirmar contraste, foco, atualização da amostra e aplicação na loja após reabrir. |
| Vitrine | Testar **Faixa de ofertas no topo** e **Campanhas extras da página inicial** separadamente, com e sem conteúdo associado e em conjunto com as configurações de **Navegação** e **Página inicial**. |

**Aceite.** Identidade, links, mídias e cores persistem corretamente e afetam os componentes previstos.

## Fase 3 — Página inicial e mídia

| Item | Verificação |
| --- | --- |
| Banner principal | Conferir largura total, zero/um/vários slides, intervalo, rotação, pausa, setas no hover e por teclado/toque, cor e movimento reduzido. |
| Banners desktop e mobile | Percorrer os seis slots de cada formato. Conferir upload, URL, alt, status, posição, desempate, reaproveitamento entre formatos, remoção e persistência. |
| Faixa de benefícios | Percorrer os quatro itens. Testar imagem ou SVG, título, texto, link e alternância entre faixa e carrossel, com itens incompletos e em larguras diferentes. |
| Vitrine superior, intermediária e inferior | Exercitar cada bloco isoladamente. Conferir fonte dos produtos, ordenação, quantidade, visibilidade, títulos, links e estados sem itens conforme os controles disponíveis. |
| Categorias e marcas | Validar lista, ordem, alinhamento, formato e visibilidade. Percorrer todos os campos de imagem de categoria e logo de marca. Selecionar pelo nome, trocar mídia, preservar vínculos antigos e testar item removido ou API indisponível. Em marcas, verificar nome + logo, só logo e só nome, dimensões e ausência de marcas não selecionadas. |
| Ordem dos blocos | Subir e descer cada bloco, testar os limites e reabrir. Confirmar categorias acima da primeira vitrine e marcas abaixo da segunda. Verificar como ficam blocos ocultos ou vazios. |
| Campanha editorial | Conferir visibilidade, texto, links e mídia nos dois formatos, incluindo dependência das posições Extra da Tray. |
| Vídeo, notícias e depoimentos | Testar cada bloco com conteúdo nativo presente e ausente. Conferir substituições, mídia, títulos, estados vazios e preferência de carregamento do vídeo em **Comunicação**. |

**Aceite.** O editor preserva a correspondência entre mídia, item e posição. A prévia em desktop e mobile reflete cada mudança.

## Fase 4 — Navegação e Catálogo

| Aba | Itens e cenários |
| --- | --- |
| Navegação | **Cabeçalho e atendimento**: testar modo de apresentação, texto da busca, ícones, sacola, telefone, dois WhatsApps, e-mail, horário e três locais. **Faixa de ofertas**: conteúdo, link, cores e opção de exibição em Vitrine. **Menu de categorias** e **links adicionais 1 a 3**: hierarquia, destino, ordem, foco e mobile. **Instagram**, **WhatsApp** e **Atalhos da loja**: visibilidade, ícones, posição, mensagem e destinos. **Rastreio de pedidos**: modos, cores, três transportadoras, instruções, links e fallback nativo. |
| Catálogo | **Categorias e busca**: posição dos filtros nativos, grade/lista, ordenação, comparação, selos e busca vazia. **Cards de produto**: ação principal, rótulo, ícones desktop/mobile, proporção, atalho WhatsApp, economia e prazo da promoção. **Página de produto**: avaliações, relacionados, compartilhamento, alinhamento, CTA, prazo e integração com variação, compra, frete e pagamento. **Catálogo e orçamento**: modo de compra, IDs, texto, destino e comportamento dos produtos fora da lista. |

**Aceite.** As opções funcionam nas rotas esperadas e os recursos nativos preservam a navegação e o fluxo de compra até a identificação em sessão de teste.

## Fase 5 — Comunicação, Operação e Ajuda

| Aba | Itens e cenários |
| --- | --- |
| Comunicação | **Newsletter**: visibilidade, textos, cores, envio e retorno da Tray com endereço de teste. **Privacidade e vídeos incorporados**: título, HTML, prévia, fallback, links, cores, fechamento e carregamento do player. **Pop-up de aviso**, **Pop-up de saída** e **Aviso de idade**: testar cada editor HTML e prévia, textos por perfil quando disponíveis, ativação, fechamento, frequência e prioridade entre avisos. Conferir consistência da renderização com conteúdo inválido e antigas configurações em texto simples. |
| Operação | **Carregamento da página inicial**: validar perfis desktop/mobile, comportamento no limite de 56 rem e interação. **Aviso na página inicial**: exibição, marca, textos, data, contagem, cores e expiração. **Backup e restauração**: exportar, revisar, aplicar no formulário, desfazer e reabrir após salvar em cópia inativa. Testar mídia fora do JSON, chaves legadas, arquivo inválido e restauração parcial. |
| Ajuda | Revisar as URLs de manual e suporte, abertura dos atalhos, comportamento com campo vazio ou inválido, fallback disponível e correspondência entre o manual e os recursos atuais. |

**Aceite.** Avisos e ações de operação funcionam com valores atuais e legados. O backup restaura os campos previstos e informa o tratamento das mídias.

## Fase 6 — Consolidação e homologação

- Executar **alterar → salvar na cópia inativa → reabrir → conferir na prévia → restaurar**. Usar um valor identificável por controle. Para campos numéricos, URLs, uploads e estados condicionais, incluir limites e valores inválidos aplicáveis. Registrar também as ações que funcionam sem salvar.
- Cruzar evidências da home, categoria, busca, produto, sacola e atalhos nativos. Retestar combinações que costumam se sobrepor, como paleta versus cor por componente, exibição versus conteúdo e ordem de blocos versus listas de produtos. Cobrir Chrome, Firefox e Safari quando disponíveis, teclado e pelo menos um celular físico.
- Priorizar falhas que impedem salvar, expõem valor incorreto na loja ou atrapalham compra. Depois, tratar falhas de funcionalidade e acessibilidade, seguidas de ajustes de texto e consistência visual. Para cada achado registrar ambiente, versão, passos, esperado, obtido e evidência. Usar os estados **Aprovado**, **Falhou**, **Bloqueado** e **Não aplicável**, com justificativa.
- Atualizar o checklist e o manual com o que foi confirmado. Manter como pendências da Tray os testes que dependem de catálogo, configuração nativa ou acesso. A aprovação das correções ocorre depois da apresentação da matriz.

**Aceite final.** Cada item do inventário tem resultado e evidência ou um bloqueio documentado. A entrega inclui a matriz, os achados priorizados e as pendências de homologação. [Checklist atual](checklist-homologacao.md)
