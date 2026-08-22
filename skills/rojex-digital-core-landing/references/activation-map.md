# Mapa de Ativação ROJEX

Use este formato antes de conectar CTAs a recursos externos.

| Recurso | Estado | Destino quando ativo | Comportamento enquanto pendente |
|---|---|---|---|
| WhatsApp geral | Ativo | `https://wa.me/<código do país + número>` | Nunca deixar vazio; usar como rota de interesse. |
| Produto do Studio | Ativo ou aguardando ativação | URL de checkout ou página do produto fornecida pelo usuário | Mostrar disponibilidade futura e abrir mensagem de WhatsApp contextual. |
| Demo de sistema | Ativo, aguardando ativação ou em desenvolvimento | URL do ambiente de demonstração fornecida pelo usuário | Mostrar prévia interna apenas quando houver conteúdo demonstrativo; usar WhatsApp para solicitar acesso real. |
| Briefing | Ativo | WhatsApp com campos preenchidos | Validar campos obrigatórios e montar mensagem legível. |

## Dados mínimos para ativação

Solicite a URL exata do checkout para cada produto e a URL de cada subdomínio de demonstração. Não deduza subdomínios, não monte links supostos e não use serviços de terceiros como substitutos sem instrução explícita do usuário.
