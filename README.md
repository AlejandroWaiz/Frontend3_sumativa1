# West Panoramix

Plataforma interna de gestión de eventos internacionales de **West Panoramix**. Permite que el personal administrativo y las productoras clientes coordinen la agenda global: registro de eventos, edición, filtros por estado, control de acceso por rol e internacionalización español/inglés, sobre Next.js con renderizado en el servidor.

## Tecnologías

- Next.js 15 (App Router) + React 19 + TypeScript
- Autenticación Azure AD B2B con MSAL (`@azure/msal-browser`, `@azure/msal-react`)
- React Hook Form (formularios y validaciones)
- react-i18next (español / inglés)
- API interna (Route Handlers) + persistencia en archivo JSON
- CSS global

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev      # entorno de desarrollo (http://localhost:3000)
npm run build    # build de producción
npm run start    # servir el build
npm run lint     # análisis estático
```

## Variables de entorno (Azure AD B2B)

Copia `.env.example` a `.env` y completa:

```env
NEXT_PUBLIC_AZURE_CLIENT_ID=
NEXT_PUBLIC_AZURE_TENANT_ID=
NEXT_PUBLIC_AZURE_REDIRECT_URI=http://localhost:3000
NEXT_PUBLIC_AZURE_AUTHORITY=https://login.microsoftonline.com/{TENANT_ID}

# Correos con rol Administrativo (separados por coma)
NEXT_PUBLIC_ADMIN_EMAILS=tu-correo@tu-dominio.com
# Productora por defecto para cuentas no administrativas
NEXT_PUBLIC_DEFAULT_PRODUCER=Gamboa Producciones
```

> Tras cambiar cualquier variable `NEXT_PUBLIC_*` hay que reiniciar `npm run dev`, porque se incrustan en el bundle en tiempo de build.

- Si las variables están completas, la app usa el flujo real de Microsoft (login/logout por redirección con MSAL).
- Si faltan credenciales, se habilita un **acceso de desarrollo** separado (selección de perfil) para poder probar la plataforma localmente. Este fallback **no reemplaza** el flujo real: al configurar Azure, el botón "Continuar con Microsoft" queda operativo automáticamente.

### Configuración básica de Azure AD B2B

1. En el portal de Azure, registra una aplicación de tipo **SPA**.
2. Agrega `http://localhost:3000` como *Redirect URI* (SPA).
3. Copia el **Application (client) ID** y el **Directory (tenant) ID** a las variables anteriores.
4. Concede los permisos delegados `openid`, `profile`, `email`.
5. En producción, **los roles deberían resolverse desde claims o grupos de Azure AD B2B**. Mientras esos claims no existan, la app resuelve el rol con una lista local de correos administrativos y un mapeo de dominios/correos a productoras (`src/features/auth/roles.ts`).

## Roles y control de acceso

- **Administrativo**: ve todos los eventos y puede crear, editar y eliminar. Correos definidos en `ADMIN_EMAILS` (ej. `admin@westpanoramix.com`).
- **Productora**: ve únicamente los eventos de su productora, en modo consulta (sin acciones de creación/edición/eliminación). La productora se asocia según correo o dominio.

Resolución de rol (`src/features/auth/roles.ts`):

- Si el correo está en `ADMIN_EMAILS` (lista base + `NEXT_PUBLIC_ADMIN_EMAILS`) → rol administrativo.
- En caso contrario → rol productora, asociando la productora por correo/dominio cuando es posible, o usando `NEXT_PUBLIC_DEFAULT_PRODUCER` como respaldo.

Para acceder como administrativo con una cuenta real de Microsoft, agrega ese correo a `NEXT_PUBLIC_ADMIN_EMAILS` y reinicia el servidor.

## Rutas

Públicas:

- `/` — portada
- `/login` — inicio de sesión (Microsoft o acceso de desarrollo)

Protegidas (redirigen a `/login` si no hay sesión):

- `/dashboard` — panel con indicadores según rol
- `/eventos` — listado, filtros y acciones
- `/eventos/nuevo` — registro de evento (solo administrativo)
- `/eventos/[id]/editar` — edición de evento (solo administrativo)
- `/productora` — vista por productora

## SSR

Las páginas `/dashboard`, `/eventos`, `/productora` y `/eventos/[id]/editar` obtienen sus datos en el servidor mediante `getEvents()` / `getEventById()` (Server Components). La verificación de sesión ocurre en cliente con MSAL mediante `ProtectedRoute`, por lo que la carga inicial se mantiene eficiente sin convertir la app en una SPA pura.

## CRUD y API interna

- `GET /api/events` — listar
- `POST /api/events` — crear
- `GET /api/events/[id]` — obtener
- `PUT /api/events/[id]` — actualizar
- `DELETE /api/events/[id]` — eliminar

La UI consume estos endpoints a través de `src/services/eventsApi.ts`; la persistencia vive en `src/lib/eventsStore.ts` (archivo `data/events.json`). En edición no se puede modificar el `id` ni la `fechaRegistro`.

## Formularios y validaciones

Formulario de eventos con React Hook Form:

- Identificador: automático, correlativo y de solo lectura.
- Fecha de registro: automática y de solo lectura.
- Nombre (mínimo 3), dirección, país (lista), ciudad (dependiente del país), productora (lista), fecha/hora inicio y término (término posterior al inicio) y estado (radio buttons).

Validaciones y mensajes localizados (es/en). El formato de fecha/hora se muestra en estilo español para Chile, Argentina, México y España, y en estilo en-US para Estados Unidos; internamente se mantiene `datetime-local` para estabilidad.

## Internacionalización

- Detección del idioma del navegador al iniciar.
- Cambio manual desde el selector del encabezado.
- Se traducen navegación, botones, formularios, errores y estados. No se traducen nombres propios (West Panoramix, nombres de productoras).

## Persistencia

Los eventos se guardan en `data/events.json`. El proyecto incluye datos iniciales de ejemplo. La UI nunca accede al archivo directamente: siempre pasa por la API interna y la capa de servicios.

## Estructura

```
src/app/                 rutas (App Router) y API interna
src/components/          UI compartida (header, badges, switcher)
src/features/auth/       MSAL, roles, contexto y guard de rutas
src/features/events/     formulario, listado, tabla, tarjetas, filtros
src/i18n/                configuración y recursos de idioma
src/lib/                 catálogos, validaciones, formateadores, store
src/services/            cliente de la API interna
src/types/               tipos compartidos
```

## Cómo probar cada requisito

- **Login**: entrar a `/login`. Con Azure configurado, usar "Continuar con Microsoft"; sin credenciales, elegir un perfil del acceso de desarrollo.
- **Rutas protegidas**: abrir `/eventos` sin sesión → redirige a `/login`.
- **Rol administrativo**: iniciar como `admin@westpanoramix.com` → ve todos los eventos y las acciones crear/editar/eliminar.
- **Rol productora**: iniciar como una productora → solo ve sus eventos, sin acciones.
- **Crear**: `/eventos/nuevo`, completar y guardar.
- **Editar**: en `/eventos`, botón *Editar*; el ID y la fecha de registro son de solo lectura.
- **Eliminar**: seleccionar un evento y confirmar.
- **Filtros**: selector de estado (Todos/Pendiente/Iniciado/Finalizado).
- **Idioma**: selector del encabezado (es/en).
- **Validaciones**: enviar el formulario incompleto o con término anterior al inicio.
