# Integração com o LinkedIn

Proposta para depois da estreia, ainda sem implementação. O site mantém o original em Markdown e o LinkedIn distribui uma chamada com link permanente.

## Publicação no perfil pessoal

A pesquisa de dezembro de 2026 indica que a [permissão aberta](https://learn.microsoft.com/en-us/linkedin/shared/authentication/getting-access) `w_member_social` dispensa Premium. É preciso cadastrar um aplicativo, habilitar [Share on LinkedIn](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin) e autorizar a conta via OAuth. A categoria `ARTICLE` compartilha uma URL. Não identificamos uma API aberta para criar artigos longos no editor nativo.

Fluxo proposto para complementar a [publicação pelo Git](adr/0001-publicacao-por-git.md):

1. O autor indica no Markdown quais versões quer divulgar. Por padrão, nenhuma.
2. Após o deploy do site, o GitHub Actions prepara uma prévia com resumo, imagem opcional e URL do texto no idioma escolhido.
3. O autor revisa e aprova a chamada antes do envio. Registrar o identificador do post por texto e idioma para evitar duplicatas em novos builds.

Exemplo de metadados propostos, ainda sem efeito no site:

```yaml
linkedin:
  publish: true
  language: pt
  summary: "Uma reflexão sobre..."
```

Antes de implementar, reconferir as permissões e a renovação da autorização. Manter credenciais fora do repositório e do site estático.

## Importação do acervo

O login permite obter nome, título profissional e foto. Segundo a [FAQ da API](https://learn.microsoft.com/en-us/linkedin/marketing/lms-faq?view=li-lms-2026-01), as permissões de perfil completo e leitura de publicações estão fechadas para novas solicitações.

Priorizar os originais fornecidos por Marcos. Se houver uma exportação da conta, inspecioná-la em `privado/` e verificar se contém textos integrais, datas e imagens antes de criar um importador. Revisar cada versão antes de incorporá-la ao site público.
