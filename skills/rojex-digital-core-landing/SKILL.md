---
name: rojex-digital-core-landing
description: Crie ou evolua landing pages institucionais da ROJEX para Software, Cloud, Studio e projetos sob medida. Use para aplicar a linguagem Núcleo Operacional, incorporar a marca ROJEX, criar CTAs de WhatsApp, carrosséis de produtos, prévias de sistemas, briefings e preparar links de compra ou demonstração para ativação futura.
---

# Landing Page ROJEX — Núcleo Operacional

## Aplicação

Use esta habilidade para construir ou aprimorar a presença institucional ROJEX. Preserve a assinatura **Núcleo Operacional**: azul-noturno, RX Signal `#14B9E4`, sinalização técnica, tipografia Space Grotesk + Manrope e uma jornada conectada entre Software, Cloud, Studio e Custom.

Não substitua a logomarca fornecida pelo usuário por uma marca genérica. Não invente avaliações, preços comerciais, links de compra, URLs de demonstração ou dados de clientes.

## Entradas necessárias

Identifique logo e ativos de marca, número de WhatsApp, ofertas ativas, links de compra, URLs de demonstração e subdomínios. Quando algum destino ainda não existir, mantenha-o como **aguardando ativação** e direcione o interesse para o WhatsApp; nunca use um link fictício.

Leia `references/activation-map.md` quando houver CTAs de compra, demonstração ou contato a configurar.

## Workflow

1. **Mapear o estado atual.** Inspecione a página e identifique quais núcleos, CTAs e ativos já existem. Registre o que está ativo e o que depende de futura publicação.
2. **Definir a direção.** Mantenha a composição assimétrica, as superfícies azul-noturno, linhas de circuito e rótulos operacionais. Use RX Signal apenas para caminhos ativos, números, status e ações.
3. **Estruturar a página.** Organize a sequência: hero institucional, mapa dos quatro núcleos, Software, Cloud, Studio, projetos sob medida e contato. Faça cada núcleo parecer parte de um mesmo sistema por meio de índices, estados e conexões visuais.
4. **Usar imagem com propósito.** Gere ou obtenha imagens distintas para hero, software, cloud e produtos digitais. Prefira representações de interface, implantação, dashboard e operação. Não repita imagens em áreas diferentes.
5. **Implementar interações.** Use os componentes acessíveis já disponíveis no projeto para menus, diálogos e carrosséis. Para cada prévia de sistema, crie conteúdo interno navegável e um CTA explícito para agendar uma apresentação.
6. **Configurar contato.** Transforme o briefing em uma mensagem organizada para `wa.me`, incluindo tipo de projeto, estágio, objetivo, prazo, orçamento e observações. Use mensagens específicas por CTA quando o contexto estiver disponível.
7. **Preparar ativação futura.** Para produtos sem checkout e sistemas sem ambiente real, preserve o card e explique a indisponibilidade com clareza. Mantenha a configuração centralizada, para que novas URLs possam ser conectadas sem redesenhar a seção.
8. **Validar.** Verifique tipagem, build, links, navegação por teclado, modal, carrossel, contraste e visual em desktop e celular. Faça uma captura visual antes de registrar a versão.
9. **Entregar.** Salve um checkpoint após a validação. Quando houver solicitação de GitHub e um repositório autorizado, envie a versão registrada usando o fluxo de integração disponível; não publique o site sem autorização explícita.

## Padrões de interface

| Área | Decisão obrigatória |
|---|---|
| Hero | Mensagem institucional à esquerda; painel operacional à direita; CTA de mapeamento e CTA de cloud. |
| Software | Cards numerados, rótulos de estado e botão de prévia apenas para sistemas demonstráveis. |
| Cloud | Planos com sinais de capacidade; CTA contextual para migração ou arquitetura. |
| Studio | Carrossel acessível com imagem, preço informado pelo usuário, CTA contextual e controles anteriores/próximos. |
| Contato | Formulário de briefing que converte os campos em mensagem de WhatsApp; nunca simule envio para um backend inexistente. |
| Integrações futuras | Exibir “aguardando ativação” para compra ou demo sem URL; permitir que o WhatsApp capture a intenção. |

## Regras de ativação

Centralize os destinos em uma constante ou arquivo de configuração. Aplique os estados abaixo:

- **Ativo:** a URL foi fornecida pelo usuário; abrir o destino real em nova aba quando apropriado.
- **Aguardando ativação:** a URL não existe; manter o produto ou sistema visível, explicar a condição e oferecer WhatsApp.
- **Em desenvolvimento:** o sistema ainda não está demonstrável; não mostrar uma prévia vazia nem prometer uma data.

## Critérios de saída

Entregue uma página que comunique uma única arquitetura de serviços ROJEX, tenha CTAs funcionais e diga a verdade sobre os recursos ainda não publicados. Informe ao usuário quais URLs futuras devem ser fornecidas para ativar compras e demonstrações reais.
