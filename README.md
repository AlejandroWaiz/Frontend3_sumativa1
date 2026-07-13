# West Panoramix

Aplicación Next.js para la gestión interna de eventos internacionales de West Panoramix. Integra los requerimientos de Semana 6 y Semana 8 en una sola entrega: formularios validados, API REST interna, SSR, carga diferida, skeleton loaders e internacionalización.

## Tecnologías

- Next.js 15 (App Router)
- React 19
- TypeScript
- React Hook Form
- react-i18next
- CSS global
- Persistencia simulada en `data/events.json`

## Requerimientos Semana 6

- Registro, listado y eliminación de eventos
- ID correlativo automático
- Validaciones con React Hook Form
- País/ciudad dependientes
- Estado del evento con radio buttons
- Fecha de registro automática
- API REST interna (`GET`, `POST`, `DELETE`)
- SSR en páginas principales
- Filtro por perfil administrativo/productora

## Requerimientos Semana 8

- `next/dynamic` para componentes diferidos
- Lazy loading de listados y paneles
- Skeleton loaders con espera simulada de 3 segundos
- Internacionalización español/inglés con `react-i18next`
- Validaciones y mensajes localizados
- Formateo de fechas según país/idioma

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

Abrir `http://localhost:3000`.

## Build

```bash
npm run build
npm start
```

## Endpoints API

- `GET /api/events` — listar eventos
- `POST /api/events` — crear evento
- `DELETE /api/events/[id]` — eliminar evento

## Cómo probar

### Formulario

1. Ir a `/eventos/nuevo`
2. Completar nombre, dirección, país, ciudad, productora, fechas y estado
3. Guardar
4. Verificar redirección a `/eventos` y mensaje de éxito

### Idioma

Usar el selector del header para cambiar entre español e inglés. Labels, botones, estados y errores deben actualizarse.

### Perfil administrativo/productora

En `/eventos`, cambiar el selector de perfil:

- `Administrativo`: muestra todos los eventos
- Productora específica: muestra solo eventos asociados

### Skeleton loaders

Al entrar a `/eventos` o `/productora`, el listado muestra skeleton durante 3 segundos antes de renderizar datos.

### SSR

Las páginas `/`, `/eventos`, `/eventos/nuevo` y `/productora` obtienen datos iniciales desde el servidor mediante `getEvents()`.

## Productoras sugeridas

- Gamboa Producciones
- Andes Live
- Nova Stage
- Pacífico Eventos

## Persistencia simulada

Los eventos se guardan en `data/events.json` a través de `src/lib/eventsStore.ts`. La UI consume la API y no accede directamente al archivo.

## Evidencias sugeridas

- Home con métricas
- Listado con skeleton y tabla
- Formulario con errores localizados
- Cambio de idioma
- Filtro por productora
- Eliminación con confirmación
- Build exitoso

## Repositorio

Agregar aquí el link al repositorio GitHub cuando corresponda.
