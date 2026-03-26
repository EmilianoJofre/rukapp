# rukapp-api

Backend de Rukapp — Ruby on Rails 7.1, API-only, PostgreSQL.

## Desarrollo

**Usar Docker Compose desde la raíz del proyecto:**

```bash
cd ..
docker compose up
```

Ver `README.md` en la raíz del proyecto para instrucciones completas.

## Dockerfiles

| Archivo | Uso |
|---|---|
| `Dockerfile.dev` | Desarrollo local con Docker Compose |
| `Dockerfile` | Producción (generado por Rails, multi-stage) |
