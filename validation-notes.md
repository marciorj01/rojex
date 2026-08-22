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
