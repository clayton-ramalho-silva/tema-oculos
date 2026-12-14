# Plano do banner principal da home

Branch `codex/banner-principal-home`, criada a partir da `main` no commit `8ed2355`. Este documento descreve o trabalho para aprovação por fase. O `config.json` fica fora do escopo.

## Resultado esperado

O banner principal vai ocupar a largura útil inteira da janela, de borda a borda, em desktop e mobile. Cada dispositivo pode ter uma sequência própria. Com uma imagem, o banner é estático. Com duas ou mais imagens válidas, vira carrossel. Quando apenas um conjunto tiver imagens, ele atende aos dois tamanhos. Sem mídia válida, a home mantém sua apresentação padrão.

Em **Editar tema → Página inicial → Banner principal**, o lojista gerencia as duas sequências, com imagem, link opcional e texto alternativo por slide. A decisão posterior à Fase 1 foi adotar o cadastro direto. A planilha oficial 1.0.16 consultada na Fase 8 exige cadastro nativo de banners, e a compatibilidade desta escolha com a homologação fica pendente. [Editor do tema](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor/settings.html) · [Checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

## Fase 1 — Validar o cadastro e os dados na Tray

- Mapear o fluxo atual. A aba **Banner principal** guarda opções de movimento e cores. As imagens vêm das posições nativas Home Desktop e Home Mobile. O tema já contempla banner único, carrossel próprio e HTML nativo. O CSS limita a seção a 90 rem.
- Em uma cópia inativa, verificar como cada posição fornece imagem, link, texto alternativo, ordem e dimensões. A posição nativa suporta o banner estático e expõe os slides dos banners rotativos JavaScript. Conferir se os dois modos permitem cadastrar todos os dados por slide e preservar os links rastreáveis fornecidos pela Tray.
- Verificar se o Studio aceita criar, trocar e remover imagens diretamente na aba, mantém a ordem e os demais campos ao salvar e reabrir, e se esse fluxo atende às regras de homologação. Caso o cadastro direto fique incompatível, apresentar para aprovação o fluxo com cadastro em **Loja virtual → Banners da loja** e controles e atalhos na aba **Banner principal**. No menu anterior, o cadastro fica em **Marketing → Banners**.

**Aceite da fase.** Registrar o fluxo aprovado, os campos que chegam ao Twig, a forma de ordenar e o limite observável de itens por dispositivo. [Cadastro de banners](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6743567784603-Como-cadastrar-banners-em-sua-loja) · [Objeto banner e slides](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/banner)

## Fase 2 — Preparar a aba Banner principal

- Organizar a aba em **Desktop** e **Mobile**, com instruções de proporção e enquadramento. No fluxo aprovado, oferecer inclusão, edição, remoção e ordem com rótulos acessíveis. Cada item deve preservar seu link e texto alternativo ao trocar a imagem ou mudar a ordem.
- Validar imagem e link e tratar campos vazios. Permitir caminho interno da loja ou URL HTTPS. Orientar o uso de texto alternativo descritivo e exigir um nome acessível quando a imagem for um link. Preservar as opções atuais de avanço manual, rotação, pausa e cor dos controles.
- Orientar o recadastro das campanhas existentes na aba Banner principal antes de aplicar a nova versão.

**Aceite da fase.** Salvar e reabrir dois banners desktop e dois mobile com links e textos diferentes. Confirmar troca de imagem, reordenação, remoção e persistência em cada sequência.

## Fase 3 — Implementar largura total e comportamento do carrossel

- Remover o limite horizontal do banner principal. Preservar a proporção das imagens e a largura habitual do conteúdo abaixo do banner. Usar os protótipos em `design/` para posicionar imagem e controles.
- Reaproveitar o Twig, CSS e JavaScript existentes. Exibir as setas nas laterais da imagem quando o carrossel tiver dois ou mais slides. Em desktop, revelá-las ao passar o ponteiro ou ao entrar pelo teclado. Manter as setas disponíveis em telas de toque e preservar a pausa da rotação automática e o respeito ao movimento reduzido. Preservar uma forma de acessar os links com JavaScript desativado.
- Priorizar a primeira imagem do dispositivo ativo e adiar os slides seguintes. Reservar espaço com dimensões conhecidas para reduzir saltos de layout e verificar que o navegador evita carregar a mídia do conjunto oculto.

**Aceite da fase.** Banner de borda a borda sem rolagem horizontal da página, slide único sem controles, carrossel navegável com vários slides e fallback correto quando falta uma sequência.

## Fase 4 — Validar e documentar

- Testar zero, um e vários slides em cada conjunto, quantidades diferentes, somente desktop, somente mobile, banner nativo legado, imagens ausentes, links inválidos e texto alternativo com acentos. Testar também a mudança de largura com a página aberta.
- Conferir a vitrine de 320 a pelo menos 1920 px, incluindo navegador móvel, toque, teclado, leitor de tela, movimento reduzido e JavaScript desativado. Inspecionar requisições do conjunto ativo e comparar LCP e CLS na prévia.
- Atualizar o manual e o checklist com o caminho de cadastro aprovado, as dimensões recomendadas e o procedimento de retorno à configuração anterior. Registrar as pendências que dependam do Studio ou da plataforma.

**Aceite da fase.** Testes e pendências apresentados antes de qualquer publicação.

## Resultado da Fase 1 — Contrato e validação

### Contrato técnico

| Cadastro | Campos documentados | Evidência e limite |
| --- | --- | --- |
| Home Desktop e Home Mobile, imagem única | `banners.home` e `banners.mobile` com `src`, `link`, `tracked_link`, `alt`, `width`, `height` e `target`. | A réplica preservou imagem, link rastreável em preferência ao link simples, dimensões e alt. A arte única apareceu nos dois tamanhos quando só uma posição tinha imagem estruturada. |
| Banner rotativo JavaScript | `slides` contém `image`, `link`, `label`, `target`, `width` e `height`. O tema usa `label` para o atributo `alt`. | A réplica preservou a ordem de entrada, links e alt de cada slide com dois itens desktop e três mobile. O limite administrativo e o mecanismo de reordenação seguem sem confirmação. O contrato documenta `tracked_link` na posição estática e `link` nos slides. |
| Banner com HTML nativo | `banner.home` e `banner.mobile` retornam marcação renderizada pela Tray. | O fallback de HTML nativo foi exercitado. No caso misto simulado, o HTML opaco do perfil detectado no servidor ocupou o lugar do conjunto estruturado do outro perfil. Revisar esse caso na Fase 3. |
| Editor do tema | O contrato geral de `settings.html` documenta a personalização e o tipo de campo `upload`. | A aba atual guarda movimento, pausa e cores. A planilha 1.0.16, consultada nesta fase, exige que os banners sejam inseridos pela área nativa da Tray. O fluxo proposto para aprovação usa **Loja virtual → Banners da loja** para criar e editar as mídias, com controles e orientação em **Página inicial → Banner principal**. No menu anterior, o cadastro fica em **Marketing → Banners**. |

[Objeto banner](https://partners.tray.com.br/themes/construindo-seu-template/referencias/objetos/banner) · [Editor do tema](https://partners.tray.com.br/themes/construindo-seu-template/editor-do-tema/editor/settings.html) · [Cadastro de banners](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6743567784603-Como-cadastrar-banners-em-sua-loja) · [Checklist oficial](https://partners.tray.com.br/themes/homologacao/checklist-obrigatorio)

### Testes executados

- **Twig em modo estrito.** Dez cenários com imagem estática, conjuntos rotativos distintos, alt com acentos, link com parâmetros, slide sem destino ou sem imagem, HTML nativo e ausência de banners. A réplica também renderizou doze slides em um perfil. Esse número descreve o teste local. A capacidade do painel ainda precisa ser aferida.
- **Chromium local.** Verificações de mídia, link, alt e controles em 390, 895, 896, 1440 e 1920 px. Foram exercitados o botão de avanço, as setas do teclado e o movimento reduzido. Nos cenários testados, o navegador pediu as imagens do perfil visível. A 1920 px, a seção mediu 1440 px devido ao limite atual de 90 rem. Nenhuma exceção de JavaScript foi observada.
- **Prévia pública.** Respondeu HTTP 200 em desktop e mobile e mostrou a apresentação padrão, sem banner principal estruturado. A abertura do painel levou à tela de login. Nenhum cadastro foi feito no ambiente da loja.
- **Ponto de implementação.** O Twig atual escapa o destino no HTML. A validação do esquema do link prevista no plano ainda precisa ser aplicada ao fluxo que aceite destinos editáveis.

### Pendências no ambiente autenticado

1. Confirmar o tema inativo e o alcance do cadastro de banners, pois as posições nativas pertencem à loja. Para o teste gravado, usar um ambiente em que os banners de teste possam ficar isolados da vitrine publicada.
2. Cadastrar dois rotativos, um em cada posição, com pelo menos duas imagens, links e textos alternativos diferentes. Salvar, reabrir, conferir `alt` ou `label` na prévia, trocar uma imagem, reordenar e verificar atualização e capacidade por posição. Confirmar também a preservação do link rastreável nos banners estáticos.
3. A alternativa com cadastro nativo foi descartada pelo lojista após esta fase. Para homologar o fluxo direto, confirmar com a Tray a compatibilidade com o checklist e testar a persistência e remoção no Studio.

## Decisão e implementação após a Fase 1

- O banner principal usa apenas os campos da aba **Página inicial → Banner principal**. O cadastro tem seis posições desktop e seis mobile, cada uma com imagem, link, alt, visibilidade e ordem. A rotação automática tem intervalo configurável. A área de banners da Tray continua atendendo às outras campanhas do tema.
- O tema ignora entradas sem imagem válida ou marcadas como ocultas. Um conjunto disponível atende aos dois tamanhos e cada conjunto tem controles apenas quando possui mais de um slide. Com ambos vazios, a home usa sua apresentação padrão.
- Fica pendente testar upload e reabertura no Studio autenticado, incluindo o caminho de arquivo retornado pela Tray. Para submissão comercial, permanece pendente a aceitação do cadastro direto pela Tray.
