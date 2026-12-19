# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA (Codex)

## Banco de dados local

O PostgreSQL 19.0 roda em Docker Compose. Inicie o banco com:

```sh
docker compose --env-file .env.development up -d
```

As credenciais e a `DATABASE_URL` ficam em `.env.development` (arquivo local ignorado pelo Git). Para parar o container sem apagar os dados:

```sh
docker compose --env-file .env.development down
```

A aplicação prioriza `DATABASE_URL` quando ela está definida, como no Preview da Vercel. URLs de bancos remotos usam SSL automaticamente quando não trazem parâmetros SSL próprios; os parâmetros da URL são respeitados. Ao configurar as credenciais separadamente (`POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER` e `POSTGRES_PASSWORD`), defina `DATABASE_SSL=true` se o servidor exigir SSL.
