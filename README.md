# Global Events

Aplicación React para la gestión inicial de acceso a un panel privado de una productora internacional de eventos. Incluye autenticación local con backend Express y autenticación cloud con Google mediante Firebase Authentication.

## Tecnologías

- React
- Vite
- React Router DOM
- Context API
- Firebase Authentication
- Node.js
- Express

## Instalación del frontend

```bash
npm install
npm run dev
```

El frontend queda disponible normalmente en `http://localhost:5173`.

## Instalación del backend local

```bash
cd server
npm install
npm run dev
```

El backend queda disponible en `http://localhost:4000`.

## Configuración de Firebase

Crear un archivo `.env` en la raíz usando `.env.example` como base:

```bash
VITE_API_URL=http://localhost:4000
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_APP_ID=tu_app_id
```

En Firebase Console se debe habilitar Authentication con el proveedor Google. La aplicación permite cuentas cuyo correo termine en:

- `@duocuc.cl`
- `@globalevents.cl`
- `@gmail.com`

## Usuarios locales de prueba

- `admin@globalevents.cl` / `Admin123`
- `productor@globalevents.cl` / `Productor123`

## Flujo de autenticación local

El formulario de acceso envía correo y contraseña al endpoint `POST /api/login`. Si las credenciales son válidas, el backend devuelve los datos básicos del usuario, su rol, `authProvider: "local"` y un token simple de sesión. La contraseña no se guarda en el navegador ni se muestra en pantalla.

## Flujo de autenticación cloud

El botón de Google abre el flujo de Firebase Authentication. Al volver, la app toma los datos básicos del usuario y valida el dominio del correo. Si el dominio no está permitido, se cierra la sesión de Firebase y se vuelve al home.

## Cierre de sesión

El botón `Cerrar sesión` limpia la sesión activa del contexto, elimina datos relacionados del almacenamiento del navegador, cierra Firebase si corresponde y redirige al home.

## Evidencias sugeridas

- Home con panel de acceso.
- Login local exitoso con usuario administrador o productor.
- Dashboard en `/bienvenida` mostrando nombre, email, tipo de acceso y rol.
- Login con Google autorizado.
- Mensaje de error con dominio no autorizado.
- Redirección al home después de cerrar sesión.
- Intento de abrir `/bienvenida` sin sesión activa.

## Repositorio

Agregar aquí el link al repositorio GitHub cuando corresponda.
