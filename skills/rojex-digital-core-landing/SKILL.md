---
name: rojex-digital-core-landing
description: Crie ou evolua landing pages institucionais da ROJEX para Software, Cloud, Studio e projetos sob medida. Use para aplicar a linguagem Núcleo Operacional, incorporar a marca ROJEX, criar CTAs de WhatsApp, carrosséis, prévias, briefing, FAQ, política de privacidade, métricas, alternância de tema, newsletter com consentimento e preparar links de compra ou demonstração para ativação futura.
---

# Landing Page ROJEX — Núcleo Operacional

## Aplicação

Use esta habilidade para construir ou aprimorar a presença institucional ROJEX. Preserve a assinatura **Núcleo Operacional**: azul-noturno, RX Signal `#14B9E4`, sinalização técnica, tipografia Space Grotesk + Manrope e uma jornada conectada entre Software, Cloud, Studio e Custom.

Não substitua a logomarca fornecida pelo usuário por uma marca genérica. Não invente avaliações, preços comerciais, links de compra, URLs de demonstração ou dados de clientes.

## Entradas necessárias

Identifique logo e ativos de marca, número de WhatsApp, ofertas ativas, links de compra, URLs de demonstração, subdomínios, ferramenta analítica, destino de newsletter e depoimentos autorizados. Quando algum destino ainda não existir, mantenha-o como **aguardando ativação** e direcione o interesse para o WhatsApp; nunca use um link fictício.

Leia `references/activation-map.md` quando houver CTAs de compra, demonstração ou contato a configurar.

## Workflow

1. **Mapear o estado atual.** Inspecione a página e identifique quais núcleos, CTAs e ativos já existem. Registre o que está ativo e o que depende de futura publicação.
2. **Definir a direção.** Mantenha a composição assimétrica, as superfícies azul-noturno, linhas de circuito e rótulos operacionais. Use RX Signal apenas para caminhos ativos, números, status e ações.
3. **Estruturar a página.** Organize a sequência: hero institucional, mapa dos quatro núcleos, Software, Cloud, Studio, projetos sob medida e contato. Faça cada núcleo parecer parte de um mesmo sistema por meio de índices, estados e conexões visuais.
4. **Usar imagem com propósito.** Gere ou obtenha imagens distintas para hero, software, cloud e produtos digitais. Prefira representações de interface, implantação, dashboard e operação. Não repita imagens em áreas diferentes.
5. **Implementar interações.** Use os componentes acessíveis já disponíveis no projeto para menus, diálogos e carrosséis. Para cada prévia de sistema, crie conteúdo interno navegável e um CTA explícito para agendar uma apresentação.
6. **Configurar contato.** Transforme o briefing em uma mensagem organizada para `wa.me`, incluindo tipo de projeto, estágio, objetivo, prazo, orçamento e observações. Use mensagens específicas por CTA quando o contexto estiver disponível.
7. **Registrar conversão.** Para cada CTA de WhatsApp, dispare um evento analítico antes da abertura da conversa. Use um nome curto e estável, como `whatsapp_contact_click`, e envie apenas contexto operacional não identificável: origem do CTA, núcleo, tipo de intenção e rótulo do botão. Nunca envie nome, e-mail, texto do briefing, telefone ou qualquer outro dado pessoal para métricas.
8. **Oferecer tema persistente.** Quando houver alternância claro/escuro, preserve a escolha no navegador, forneça texto alternativo para o botão e mantenha contraste, superfícies e CTAs legíveis nos dois modos. O modo claro deve traduzir a mesma linguagem operacional; não reduza a marca a uma paleta genérica.
9. **Capturar newsletter com consentimento.** Armazene somente o e-mail e a data de inscrição necessários para o canal. Exija consentimento explícito, vincule a política de privacidade, informe a finalidade e não simule persistência em uma página estática. Previna duplicidade e não envie o e-mail para eventos de análise.
10. **Publicar depoimentos autênticos.** Só exiba depoimentos, avaliações, fotos, cargos ou marcas quando o usuário fornecer material real e autorização de uso. Não gere, preencha ou simule depoimentos e notas. Sem conteúdo autorizado, apresente apenas uma área editorial honesta, solicitando permissão para futuras histórias de clientes.
11. **Adicionar transparência e FAQ.** Crie uma página de política de privacidade com link no rodapé, identificando claramente pontos a complementar quando dados empresariais ou contatos específicos não forem fornecidos. Inclua um FAQ acessível com perguntas reais sobre produtos, hospedagem, prazos, demonstrações e compra; não prometa resultados, preços ou funcionalidades não confirmadas.
12. **Preparar ativação futura.** Para produtos sem checkout e sistemas sem ambiente real, preserve o card e explique a indisponibilidade com clareza. Mantenha a configuração centralizada, para que novas URLs possam ser conectadas sem redesenhar a seção.
13. **Validar.** Verifique tipagem, build, links, navegação por teclado, modal, carrossel, FAQ, política, tema, newsletter, contraste e visual em desktop e celular. Confirme também que eventos de conversão excluem dados pessoais e que a inscrição de newsletter persiste sem duplicidade. Faça uma captura visual antes de registrar a versão.
14. **Entregar.** Salve um checkpoint após a validação. Quando houver solicitação de GitHub e um repositório autorizado, envie a versão registrada usando o fluxo de integração disponível; não publique o site sem autorização explícita.

## Padrões de interface

| Área | Decisão obrigatória |
|---|---|
| Hero | Mensagem institucional à esquerda; painel operacional à direita; CTA de mapeamento e CTA de cloud. |
| Software | Cards numerados, rótulos de estado e botão de prévia apenas para sistemas demonstráveis. |
| Cloud | Planos com sinais de capacidade; CTA contextual para migração ou arquitetura. |
| Studio | Carrossel acessível com imagem, preço informado pelo usuário, CTA contextual e controles anteriores/próximos. |
| Contato | Formulário de briefing que converte os campos em mensagem de WhatsApp; nunca simule envio para um backend inexistente. |
| FAQ | Accordion acessível, respostas objetivas e sem promessas comerciais não verificadas. |
| Privacidade | Página independente, linkada no rodapé, com aviso de rascunho quando dados do controlador estiverem incompletos. |
| Métricas | Evento de conversão por CTA de WhatsApp, com origem e intenção; excluir dados pessoais e conteúdo do briefing. |
| Tema | Alternância clara/escura persistente, com contraste operacional nos dois modos e botão rotulado. |
| Newsletter | E-mail persistido com consentimento explícito, prevenção de duplicidade e link para a política. |
| Depoimentos | Conteúdo, avaliações e imagens fornecidos pelo cliente e autorizados; sem dados inventados ou “exemplos”. |
| Integrações futuras | Exibir “aguardando ativação” para compra ou demo sem URL; permitir que o WhatsApp capture a intenção. |

## Regras de ativação

Centralize os destinos em uma constante ou arquivo de configuração. Aplique os estados abaixo:

- **Ativo:** a URL foi fornecida pelo usuário; abrir o destino real em nova aba quando apropriado.
- **Aguardando ativação:** a URL não existe; manter o produto ou sistema visível, explicar a condição e oferecer WhatsApp.
- **Em desenvolvimento:** o sistema ainda não está demonstrável; não mostrar uma prévia vazia nem prometer uma data.

## Critérios de saída

Entregue uma página que comunique uma única arquitetura de serviços ROJEX, tenha CTAs funcionais e diga a verdade sobre os recursos ainda não publicados. Informe ao usuário quais URLs futuras devem ser fornecidas para ativar compras e demonstrações reais.
