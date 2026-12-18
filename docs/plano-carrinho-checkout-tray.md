# Plano de validação do carrinho e checkout da Tray

## Ponto de partida

Na revisão anterior, um produto simples e outro com variação chegaram a `/checkout/cart` com os itens e subtotais esperados. No produto simples, o simulador da página de produto respondeu e abriu o resultado. No carrinho, o CEP de teste não apresentou opções de entrega e **Continuar** manteve a etapa atual. Ainda falta distinguir se a consulta de frete deixou de ser disparada, se retornou sem opções ou se houve uma validação posterior ao cálculo. [Checklist de homologação](checklist-homologacao.md)

A sacola do tema usa `links.cart` para encaminhar ao carrinho nativo. A documentação da Tray situa o cálculo e a seleção da entrega na etapa de carrinho e descreve as opções de obrigatoriedade do CEP e seleção automática do frete. O plano mantém `config.json` intacto e as operações de compra e entrega sob responsabilidade da Tray. [Carrinho e checkout](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/44328792901019-Nova-experi%C3%AAncia-de-checkout-e-carrinho) · [Configurações gerais](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6735867456411-Configura%C3%A7%C3%B5es-gerais-da-loja)

## Fase 1 — Reproduzir e registrar o bloqueio

- Usar sessões novas na prévia. Adicionar um produto físico simples e outro com variação, em testes separados. Conferir item, quantidade, subtotal e o destino ao abrir o carrinho pela página de produto e pela sacola do tema.
- No carrinho, testar a sequência **preencher CEP → Buscar → escolher entrega, se disponível → Continuar**. Comparar desktop e celular, registrar estado do botão, mensagens visíveis, erros do console e requisições de cálculo e avanço, sem registrar cookies, tokens ou dados pessoais.
- Comparar, na mesma loja e com os mesmos itens e CEPs de teste, o caminho pela prévia e o carrinho acessado fora dela, se estiver disponível.

**Aceite.** Identificar a primeira etapa que falha e registrar se o carrinho dispara a cotação, se a Tray responde e o que acontece após a seleção de uma entrega.

## Fase 2 — Validar a configuração e a cobertura de frete

- No painel da Tray, usar **Vendas → Simulador de Frete** com os mesmos produtos, variações, quantidades e CEPs. Comparar valores, prazos e opções com o simulador da página de produto e com o carrinho.
- Conferir CEP de origem, peso e dimensões dos produtos, métodos ativos, faixas de CEP e restrições de serviço. Verificar também se o CEP é obrigatório e se a Tray pré-seleciona a entrega.
- Testar um CEP com cobertura confirmada, um válido sem cobertura e um inválido. Caso seja necessário habilitar uma tabela ou modalidade para diagnóstico, fazê-lo em ambiente de teste após aprovação dessa alteração.

**Aceite.** Obter pelo menos uma cotação válida de referência e explicar divergências entre painel, página de produto e carrinho. [Simulador de frete](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6735386265755-Como-utilizar-o-simulador-de-frete) · [Tabelas por faixa de CEP](https://basedeconhecimento.tray.com.br/hc/pt-br/articles/6735972422939-Como-configurar-tabelas-por-faixa-de-CEP)

## Fase 3 — Corrigir a causa confirmada

- Se o tema estiver entregando o carrinho à Tray com rota, sessão ou estado incorreto, corrigir a integração e repetir o teste de ambos os pontos de entrada.
- Se a cotação falhar pela configuração de frete, ajustar a configuração aprovada no ambiente de teste e repetir a comparação.
- Se a entrega estiver disponível e selecionada, mas o botão continuar bloqueado no carrinho nativo, registrar reprodução, horário, rota, status HTTP e mensagens para o suporte da Tray. Manter as validações nativas de entrega e compra.

**Aceite.** Um carrinho físico com entrega disponível e selecionada avança para a identificação. Um CEP sem cobertura ou inválido recebe um retorno compreensível. Se a correção depender da Tray, documentar o bloqueio e o cenário que o reproduz.

## Fase 4 — Validar o fluxo e atualizar a homologação

- Retestar produto simples, produto com variação, alteração de quantidade e remoção de item. Conferir se a entrega e os totais são recalculados corretamente e se a sacola continua encaminhando ao carrinho nativo.
- Validar carrinho, identificação, endereço, entrega e pagamento com uma conta de teste, em desktop e celular. Confirmar pedido apenas em ambiente de teste com cobranças desabilitadas e autorização para gerar o pedido.
- Atualizar o checklist com a matriz executada, a causa confirmada, os resultados em Chrome, Firefox e Safari quando disponíveis e as pendências restantes.

**Aceite.** Ter evidências do percurso da sacola à identificação e, quando o ambiente permitir, até o pedido de teste. [Requisitos de consistência e funcionalidade da Tray](https://partners.tray.com.br/themes/homologacao/requerimentos/consistencia-e-funcionalidade)
