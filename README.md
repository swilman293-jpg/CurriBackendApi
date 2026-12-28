# CurriBackendApi

Portafolio full-stack de **Wilman Jesús Sánchez Benavides**. El backend es una API REST en **ASP.NET Core 10** con PostgreSQL, autenticación JWT y subida de evidencias a Cloudinary. El frontend vive en `wwwroot/` y consume esa API.

Sitio publicado: [https://curri-portfolio-5e512.web.app/](https://curri-portfolio-5e512.web.app/)  
API: [https://curribackendapi-1.onrender.com](https://curribackendapi-1.onrender.com)

## Stack

- ASP.NET Core 10, Entity Framework Core, JWT, Swagger
- PostgreSQL
- Cloudinary para imágenes
- Frontend estático (HTML, CSS, JavaScript) con panel de administración
- Despliegue: Render (API) y Firebase Hosting (sitio)

## Requisitos

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- PostgreSQL
- Variables de entorno (no hay secretos en el repositorio)

## Variables de entorno

Configura estas variables en Render (y en local). **Rota** la contraseña de la base de datos y la clave JWT si alguna vez estuvieron en el código o en `appsettings.json`.

| Variable | Obligatoria | Descripción |
| --- | --- | --- |
| `DefaultConnection` | Sí | Cadena Npgsql. También vale `ConnectionStrings__DefaultConnection`. |
| `Jwt__Key` | Sí | Clave de firma JWT, mínimo 32 caracteres. |
| `Jwt__Issuer` | No | Por defecto `CurriBackendApi`. |
| `Jwt__Audience` | No | Por defecto `CurriBackendApiUsers`. |
| `Cloudinary__CloudName` | Para fotos | Nombre de cuenta Cloudinary. |
| `Cloudinary__ApiKey` | Para fotos | API key de Cloudinary. |
| `Cloudinary__ApiSecret` | Para fotos | API secret de Cloudinary. |
| `CORS_ALLOWED_ORIGINS` | No | Orígenes extra, separados por coma. |
| `ASPNETCORE_ENVIRONMENT` | No | `Production` en Render. |
| `AdminSeed__Email` | No | Email del administrador a crear o resetear al arrancar. |
| `AdminSeed__Password` | No | Contraseña (mínimo 8 caracteres) para crear o resetear ese administrador. |

`AdminSeed__Email` y `AdminSeed__Password` son opcionales. Si ambas están definidas, la API crea o actualiza esa cuenta de administrador al iniciar. **Quítalas** después de crear o resetear el administrador.

Orígenes CORS permitidos por defecto:

- `https://curri-portfolio-5e512.web.app`
- `https://curri-portfolio-5e512.firebaseapp.com`
- `https://curribackendapi-1.onrender.com`
- `localhost` / `127.0.0.1` solo en Development

## Ejecutar en local

```bash
export DefaultConnection="Host=localhost;Port=5432;Database=curriculum_db;Username=postgres;Password=TU_PASSWORD"
export Jwt__Key="cambia-esta-clave-por-una-de-32-o-mas"
export ASPNETCORE_ENVIRONMENT=Development
dotnet restore
dotnet run
```

La API y el sitio quedan en `http://localhost:5179`. Swagger está disponible en Development.

El panel de administración no aparece en la barra pública. Ábrelo con el punto discreto del pie de página o con `/#admin`.

En Firebase Hosting el sitio pinta de inmediato el snapshot estático `wwwroot/data/portfolio-snapshot.json` (y la caché `localStorage` `ws-portfolio-cache-v1` si existe). Después consulta en segundo plano `/api/Usu`, `/api/Educacion`, `/api/Experiencia`, `/api/Habilidades` y `/api/Prueba` en Render y actualiza la vista solo si los datos cambiaron. Si la API está dormida o falla, se mantiene el snapshot ya renderizado.

`POST /api/Auth/register` exige un JWT de administrador. El login tiene límite de intentos.

## Endpoints públicos

- `GET /api/Usu`
- `GET /api/Educacion`
- `GET /api/Experiencia`
- `GET /api/Habilidades`
- `GET /api/Prueba` (sin `jwtToken` ni `usuarioEmail`)

El resto de escrituras requiere `Authorization: Bearer <token>`.

## Docker

```bash
docker build -t curri-backend .
docker run -p 8080:8080 \
  -e DefaultConnection="..." \
  -e Jwt__Key="..." \
  curri-backend
```

La imagen usa `mcr.microsoft.com/dotnet/sdk:10.0` y `mcr.microsoft.com/dotnet/aspnet:10.0`.
