# clone-tabnews-ia

Implementação do https://tabnews.com.br para o https://curso.dev utilizando agentes de IA.

## Banco de dados local

O PostgreSQL 19.0 roda em Docker Compose. Inicie o banco com:

```sh
docker compose --env-file .env.development up -d
```

As credenciais e a `DATABASE_URL` ficam em `.env.development` (arquivo local ignorado pelo Git). Para parar o container sem apagar os dados:

```sh
docker compose --env-file .env.development down
```
