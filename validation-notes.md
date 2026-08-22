# Validação de interações — ROJEX

## 22 de agosto de 2026

A página carregou corretamente no ambiente de visualização. Os CTAs de contato, incluindo o botão flutuante, expõem links `wa.me` com o número `5541991080293` e mensagens de contexto específicas para Cloud, Studio, projetos e contato geral.

Os dois botões de demonstração estão presentes como controles de interface para ROJEX Advocacia e ROJEX Delivery / Food. A tentativa de acioná-los pelo navegador de validação não atualizou a captura desse navegador; a validação visual e de interação será concluída pela prévia do projeto e pelas capturas responsivas.

O diálogo de ROJEX Advocacia foi aberto no navegador de validação. A aba **Prazos** também foi acionada com sucesso e substituiu o painel de processos pela agenda de compromissos, confirmando a atualização de estado do modal.

O modal foi fechado pelo controle padrão. No ROJEX Studio, o controle **Próximo produto** foi acionado e o carrossel avançou da primeira demonstração de kit para redes sociais para o item seguinte, preservando os controles anterior e próximo na interface.

O botão de demonstração de **ROJEX Delivery / Food** foi acionado no navegador de validação. A abertura visual do respectivo painel será verificada na próxima leitura do ambiente, pois o navegador de teste atualiza o estado dos componentes de diálogo em etapa posterior à ação de clique.

A prévia de **ROJEX Delivery / Food** foi aberta com sucesso. O painel mostra indicadores de pedidos, preparação e ticket médio, além da aba alternativa de cardápio e de um CTA para agendar uma apresentação pelo WhatsApp.

Na versão atual, o briefing estruturado foi renderizado com campos de contato, seleção do núcleo, estágio, prazo, investimento, objetivo e contexto. Os CTAs do ROJEX Studio exibem corretamente o estado de checkout aguardando ativação, enquanto Advocacia e Delivery indicam que os ambientes reais dependem dos futuros subdomínios.

Durante a validação no navegador, não foi identificada abertura de conversa externa em uma tentativa de envio sem os campos necessários. A submissão nativa do formulário foi então acionada para confirmar as mensagens de validação antes de testar o fluxo completo com dados de exemplo.

O formulário apresentou as mensagens esperadas para nome, núcleo de interesse e objetivo quando enviado vazio. Em seguida, os campos de texto foram preenchidos com dados de validação não reais para testar a montagem da mensagem final sem usar dados de clientes.

O seletor de núcleo foi aberto e a opção **Software / SaaS** foi aplicada corretamente ao briefing de validação. Os demais campos opcionais permanecem livres para o usuário preencher conforme o estágio real da operação.

Com dados de validação, o briefing gerou uma URL para o WhatsApp contendo nome, empresa, e-mail, núcleo, estágio, objetivo, prazo, faixa de investimento e observações. A URL foi capturada internamente durante o teste, sem abrir uma conversa externa.

O FAQ e o link de Política de Privacidade estão presentes na página principal, e a rota de privacidade apresenta seu conteúdo independente. Para validar as métricas de conversão sem abrir conversas externas, foi preparado no navegador um coletor local para os eventos emitidos pelos CTAs de WhatsApp.

O CTA de contato do cabeçalho emitiu corretamente o evento `whatsapp_contact_click` com os campos `cta: header_contact`, `area: navegacao` e `intent: solucao_digital`. A captura confirma que o evento contém apenas contexto operacional e não inclui informações pessoais.

A rota `/privacidade` foi aberta com sucesso e apresenta o link de retorno ao site. O padrão de eventos foi implementado com base na documentação oficial do Umami sobre eventos e dados de evento: https://umami.is/docs/track-events e https://umami.is/docs/event-data.

O FAQ foi acessado no navegador para verificar sua interação por accordion. A primeira simulação de clique não alterou o estado do painel; a ativação nativa do botão confirmou a abertura correta da primeira resposta, com `aria-expanded="true"` e o item em estado `open`. A página principal e a rota de privacidade também foram verificadas em layout móvel.

Na versão full-stack, a alternância do cabeçalho mudou corretamente de tema escuro para claro e atualizou o rótulo para o próximo estado disponível. A preferência foi definida para persistir no navegador por meio do provedor de tema existente.

O formulário de newsletter foi preenchido apenas com um endereço de validação e submetido sem consentimento. A interface bloqueou a operação antes de qualquer gravação e exibiu a mensagem de consentimento exigido. A persistência e a normalização de e-mail também possuem cobertura automatizada no backend.

A revisão móvel confirmou a leitura do controle de tema, da seção editorial de relatos e do formulário de newsletter até o rodapé. A versão foi enviada para a branch `main` do repositório ROJEX no commit `20f1aa94deefa5d097db0888556d9854680a0d55`.

Para concluir a validação de sucesso da newsletter, foi preenchido no formulário um endereço de e-mail fornecido e autorizado pelo responsável, sem registrar esse dado pessoal nesta documentação.

Com consentimento explícito marcado, a inscrição autorizada foi persistida com sucesso e a interface exibiu a confirmação de entrada na lista ROJEX. O formulário foi limpo após a resposta do servidor.

O mesmo endereço autorizado foi preparado uma segunda vez, com novo consentimento explícito, para confirmar que o sistema reconhece uma inscrição já existente sem duplicar o cadastro.

O segundo envio foi processado sem manter o formulário preenchido, confirmando o tratamento do cadastro já existente pela interface. A contagem do registro ativo será conferida sem expor o endereço utilizado.

A consulta por identificador não reversível confirmou exatamente um registro ativo para a inscrição autorizada, validando a prevenção de duplicidade no armazenamento.
