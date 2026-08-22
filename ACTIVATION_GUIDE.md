# Ativação de destinos externos — ROJEX

Os CTAs de compra e de demonstração estão centralizados em `client/src/pages/Home.tsx`, na constante `activationTargets`. Enquanto os destinos não existem, o site mantém o estado **aguardando ativação** e direciona o interesse contextual para o WhatsApp.

| Área | Chave de configuração | Dado necessário para ativar |
|---|---|---|
| Kit para redes sociais | `activationTargets.studio.socialKit` | URL pública do checkout ou página de compra. |
| Sites prontos para ativar | `activationTargets.studio.websiteTemplates` | URL pública do checkout ou página de compra. |
| Vídeos e vinhetas editáveis | `activationTargets.studio.motionKit` | URL pública do checkout ou página de compra. |
| ROJEX Advocacia | `activationTargets.systems.advocacia` | URL do ambiente de demonstração em subdomínio publicado. |
| ROJEX Delivery / Food | `activationTargets.systems.delivery` | URL do ambiente de demonstração em subdomínio publicado. |

Para ativar um destino, substitua o valor `null` pela URL completa com `https://`. O card altera automaticamente sua ação para **Abrir checkout** ou **Testar ambiente**. Não informe subdomínios previstos antes de eles estarem publicados e acessíveis.

O briefing já está ativo e monta uma mensagem estruturada no WhatsApp **+55 (41) 99108-0293**. Os campos obrigatórios são nome, núcleo de interesse e objetivo principal.
