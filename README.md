# BeKind Network - Gestión de Acciones

Aplicación web desarrollada en React para la gestión de acciones y categorías de la plataforma BeKind Network.

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38bdf8)
![Status](https://img.shields.io/badge/Status-Completed-success)

## Descripción

Esta aplicación permite a los administradores de BeKind Network gestionar categorías de acciones solidarias, visualizar un listado paginado y crear nuevas categorías mediante una interfaz moderna y responsiva.

## Características Principales

### Autenticación

- Login con email y contraseña
- Almacenamiento seguro del token en localStorage
- Protección de rutas privadas
- Toggle para mostrar/ocultar contraseña
- Manejo de errores con feedback visual
- Estados de loading durante autenticación

### Dashboard

- Sidebar de navegación completo
- Listado de categorías/acciones en tabla
- Paginación funcional (10 items por página)
- Búsqueda en tiempo real por título y descripción
- Filtros preparados en UI
- Estados de loading, empty state y error state
- Badges de estado (Activo/Inactivo)
- Botones de acción por fila (Editar/Eliminar)
- Información del usuario autenticado

### Crear Categoría

- Drawer lateral animado con slide-in
- Formulario con validaciones:
  - Nombre de categoría (requerido)
  - Descripción (requerido, contador 0/250)
  - Tipo (requerido)
  - Color (opcional)
- Toggle de estado Activo/Inactivo
- Validación en tiempo real
- Feedback visual de errores
- Mensaje de éxito al crear
- Actualización automática del listado

### Diseño UI/UX

- Diseño fiel a mockups de Figma
- Fondo animado con círculos de colores pastel
- Paleta de colores corporativa (#1e1548)
- Responsive design
- Animaciones y transiciones suaves
- Iconografía consistente (Lucide React)

## Tecnologías Utilizadas

- **React 18.2.0** - Framework de UI
- **JavaScript ES6+** - Lenguaje de programación
- **Context API** - Manejo de estado global
- **React Hooks** - useState, useEffect, useContext
- **Tailwind CSS 3.4.1** - Framework de estilos
- **Lucide React** - Biblioteca de iconos
- **Fetch API** - Consumo de APIs REST
- **localStorage** - Persistencia de sesión

## Instalación

### Prerrequisitos

- Node.js 14+ instalado
- npm o yarn
- Navegador web moderno

### Pasos de instalación

1. **Clonar el repositorio**

```bash
git clone https://github.com/tu-usuario/bekind-actions-management.git
cd bekind-actions-management
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Verificar versión de Tailwind (debe ser 3.x)**

```bash
npm list tailwindcss
```

Si es versión 4.x, hacer downgrade:

```bash
npm uninstall tailwindcss
npm install -D tailwindcss@3.4.1
```

4. **Iniciar la aplicación**

```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## Uso

### Iniciar Sesión

1. Accede a la aplicación
2. Usa las credenciales de prueba:
   - **Email:** `a.berrio@yopmail.com`
   - **Password:** `AmuFK8G4Bh64Q1uX+IxQhw==`
3. Haz clic en "Ingresar"

### Navegar en el Dashboard

- El sidebar muestra todas las secciones disponibles
- "Categorías de acciones" está activo por defecto
- Usa la barra de búsqueda para filtrar categorías
- Navega entre páginas con los botones de paginación

### Crear Nueva Categoría

1. Haz clic en "Crear nueva categoría"
2. Se abrirá un drawer lateral
3. Completa los campos:
   - **Nombre de la categoría** (obligatorio)
   - **Descripción** (obligatorio)
   - **Tipo** (obligatorio)
   - **Color** (opcional)
4. Activa o desactiva el toggle según necesites
5. Haz clic en "Guardar"
6. El listado se actualizará automáticamente

### Cerrar Sesión

Haz clic en el ícono de logout en la esquina superior derecha.

## Estructura del Proyecto

```
bekind-actions-management/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.jsx           # Pantalla de autenticación
│   │   ├── Dashboard.jsx       # Vista principal del dashboard
│   │   ├── Sidebar.jsx         # Navegación lateral
│   │   └── CreateDrawer.jsx    # Formulario de creación
│   ├── context/
│   │   └── AuthContext.jsx     # Context de autenticación
│   ├── hooks/
│   │   └── useAuth.js          # Hook personalizado
│   ├── services/
│   │   └── api.js              # Servicios de API
│   ├── App.js                  # Componente principal
│   ├── index.js                # Punto de entrada
│   └── index.css               # Estilos globales (Tailwind)
├── tailwind.config.js          # Configuración de Tailwind
├── postcss.config.js           # Configuración de PostCSS
├── package.json
└── README.md
```

## API Endpoints

### Autenticación

**POST** `/api/Authentication/Login`

```
URL: https://dev.apinetbo.bekindnetwork.com/api/Authentication/Login
Content-Type: application/json

Body:
{
  "username": "a.berrio@yopmail.com",
  "password": "AmuFK8G4Bh64Q1uX+IxQhw=="
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

### Listar Acciones

**GET** `/api/v1/actions/admin-list`

```
URL: https://dev.api.bekindnetwork.com/api/v1/actions/admin-list?pageNumber=1&pageSize=10
Authorization: Bearer {token}
Content-Type: application/json

Response:
{
  "items": [...],
  "totalPages": 5,
  "total": 50
}
```

### Crear Acción

**POST** `/api/v1/actions/admin-add`

```
URL: https://dev.api.bekindnetwork.com/api/v1/actions/admin-add
Authorization: Bearer {token}
Content-Type: application/json

Body:
{
  "title": "Nombre de la categoría",
  "description": "Descripción de la acción",
  "category": "Tipo",
  "isActive": true
}
```

## Decisiones Técnicas

### 1. Context API vs Redux

**Elegido:** Context API

**Razones:**

- Estado global mínimo (solo autenticación)
- Sin dependencias adicionales
- Suficiente para la escala del proyecto
- Menor curva de aprendizaje

### 2. Validación de Formularios

**Elegido:** Validación manual

**Razones:**

- Control total sobre las validaciones
- Formulario pequeño no justifica librería
- Feedback en tiempo real personalizado
- Sin overhead de librerías externas

### 3. Fetch API vs Axios

**Elegido:** Fetch API nativo

**Razones:**

- Sin dependencias adicionales
- Reduce bundle size
- Suficiente para requests JSON simples
- Soporte nativo en navegadores modernos

### 4. Tailwind CSS

**Ventajas:**

- Desarrollo rápido con utility classes
- Bundle optimizado (solo clases usadas)
- Consistencia en el diseño
- Fácil mantenimiento

### 5. Estructura de Componentes

- **Separación de responsabilidades:** Componentes, Hooks, Services separados
- **Componentes reutilizables:** Login, Dashboard, Sidebar, Drawer
- **Lógica centralizada:** api.js para todas las llamadas HTTP
- **Context para estado global:** AuthContext para autenticación

## Credenciales de Prueba

**Email:**

```
a.berrio@yopmail.com
```

**Password:**

```
AmuFK8G4Bh64Q1uX+IxQhw==
```

## Supuestos y Consideraciones

### Payload del API `/admin-add`

El endpoint no está completamente documentado. Se infirió la estructura basándose en:

- La respuesta del endpoint `/admin-list`
- Nombres comunes en APIs REST
- El diseño de Figma

**Estructura asumida:**

```javascript
{
  "title": "string",        // Nombre de la categoría
  "description": "string",  // Descripción detallada
  "category": "string",     // Tipo/categoría
  "isActive": boolean       // Estado activo/inactivo
}
```

### Campos Seleccionados

Se implementaron 4 campos principales:

1. **Título/Nombre** - Identificación de la acción
2. **Descripción** - Contexto y detalles
3. **Tipo/Categoría** - Clasificación
4. **Color** - Personalización visual (opcional)
5. **Estado Activo** - Toggle para habilitar/deshabilitar

### Manejo de Errores

- Try-catch en todas las llamadas API
- Mensajes de error claros para el usuario
- Estados de loading durante operaciones
- Validación de campos requeridos

### Búsqueda y Filtros

**Búsqueda:** Implementada del lado del cliente para mejor UX

- Filtrado instantáneo
- Menor carga al servidor
- Eficiente para datasets pequeños

**Mejora futura:** Implementar búsqueda del lado del servidor para datasets grandes

## Troubleshooting

### Error: Tailwind v4 no compatible

```
Error: It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin
```

**Solución:**

```bash
npm uninstall tailwindcss
npm install -D tailwindcss@3.4.1
```

### Error: "Credenciales inválidas"

- Verifica que estés usando las credenciales exactas
- Asegúrate de incluir el `==` al final de la contraseña
- Revisa la consola del navegador para más detalles

### Error: "Error al cargar acciones"

- Verifica que hayas iniciado sesión correctamente
- Revisa que el token esté en localStorage
- Comprueba tu conexión a internet
- Abre la consola del navegador (F12) para ver detalles

### La paginación no funciona

- Verifica que la API esté retornando `totalPages`
- Revisa la estructura de la respuesta en Network tab
- Verifica que `items` o `data` contengan el array

### CORS errors

Los endpoints están en subdominios diferentes:

- Autenticación: `dev.apinetbo.bekindnetwork.com`
- Acciones: `dev.api.bekindnetwork.com`

Esto es intencional y el servidor debe manejar CORS correctamente.

## Mejoras Futuras

### Corto Plazo

- [ ] Implementar edición de categorías
- [ ] Implementar eliminación con modal de confirmación
- [ ] Agregar tests unitarios (Jest + React Testing Library)
- [ ] Implementar refresh token
- [ ] Agregar skeleton loaders
- [ ] Validación más robusta de formularios

### Mediano Plazo

- [ ] Upload de imágenes/logos con preview
- [ ] Filtros avanzados (fecha, estado, tipo)
- [ ] Exportación de datos (CSV, Excel)
- [ ] Vista de detalles de categoría
- [ ] Historial de cambios/auditoría
- [ ] Notificaciones toast

### Largo Plazo

- [ ] Migración a TypeScript
- [ ] Internacionalización (i18n)
- [ ] Dark mode
- [ ] PWA (Progressive Web App)
- [ ] Analytics e insights
- [ ] Roles y permisos de usuario

## Scripts Disponibles

### `npm start`

Inicia el servidor de desarrollo en `http://localhost:3000`

### `npm run build`

Crea una versión optimizada para producción en la carpeta `build/`

### `npm test`

Ejecuta los tests (requiere configuración adicional)

### `npm run eject`

**Nota:** Esta es una operación de un solo sentido. No se puede revertir.
