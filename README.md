# BFLOOW — sitio web

Sitio estático construido con [Astro](https://astro.build) y Tailwind CSS, desplegado en Netlify.

## Requisitos

- Node.js 22 o superior
- pnpm (`corepack enable` instala la versión definida en `package.json`)

## Desarrollo local

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # genera dist/
pnpm preview    # sirve dist/ localmente
pnpm check      # verificación de tipos
```

## Estructura

| Carpeta                  | Contenido                                                         |
| ------------------------ | ----------------------------------------------------------------- |
| `src/pages`              | Rutas del sitio (home, blog, portafolio, portal growth, 404)      |
| `src/components`         | Componentes de cada sección                                       |
| `src/data`               | Textos y datos editables: servicios, equipo, clientes, portafolio |
| `src/content/blog`       | Notas del blog en Markdown                                        |
| `src/dashboards`         | Dashboards HTML del portal growth                                 |
| `netlify/edge-functions` | Control de acceso del portal `/growth`                            |
| `public`                 | Archivos servidos tal cual (logos, videos, robots.txt)            |

Para publicar una nota nueva basta con agregar un archivo `.md` en `src/content/blog` con el mismo formato que las existentes.

## Despliegue continuo

El sitio se publica automáticamente en Netlify con cada `push` a la rama principal. La configuración de build está en `netlify.toml`.

Para conectar el repositorio por primera vez:

1. Netlify → **Add new project → Import an existing project** y elegir el repositorio (o, en un proyecto existente, **Project configuration → Build & deploy → Link repository**).
2. Netlify toma el comando y la carpeta de publicación desde `netlify.toml`.
3. Configurar las variables de entorno del portal growth (ver abajo).

Cada pull request genera además una vista previa (_deploy preview_) con su propia URL.

## Portal growth (`/growth`)

Los dashboards `/growth/cat` (Clínica Alemana Temuco) y `/growth/cav` (Clínica Alemana Valdivia) están protegidos por clave. La validación ocurre en el servidor, en `netlify/edge-functions/growth.ts`; el HTML no contiene ningún secreto.

Variables de entorno requeridas en Netlify (**Project configuration → Environment variables**):

| Variable              | Uso                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------- |
| `GROWTH_SECRET`       | Texto aleatorio largo que firma la sesión. Cambiarlo cierra todas las sesiones abiertas. |
| `GROWTH_HASH_CAT`     | Hash de la clave de Temuco                                                               |
| `GROWTH_HASH_CAV`     | Hash de la clave de Valdivia                                                             |
| `GROWTH_HASH_AGENCIA` | Hash de la clave de la agencia (abre ambos dashboards)                                   |

Para crear una clave y su hash:

```bash
pnpm growth-hash             # genera una clave aleatoria
pnpm growth-hash MiClave123  # o calcula el hash de una clave propia
```

Se guarda el valor `Hash` en la variable correspondiente y se entrega la `Clave` a quien corresponda. Tras cambiar variables hay que volver a desplegar.

Si falta `GROWTH_SECRET`, el portal responde "Portal no configurado". Tras 5 intentos fallidos desde una misma IP, el acceso se bloquea 15 minutos.

## Formulario de contacto

Usa Netlify Forms (formulario `contact`). Los envíos se ven en Netlify → **Forms**, donde también se configuran las notificaciones por correo.
