# AGENTS.md

## Propósito del proyecto

Este proyecto corresponde al sitio web oficial de **Gozzo**, un emprendimiento enfocado en ofrecer productos para ocasiones especiales como cumpleaños, fechas especiales, obsequios y eventos.

El objetivo principal es construir una landing page moderna, clara, visual y fácil de mantener, desarrollada con **React, TypeScript y Vite** en el frontend, y **Next.js, Prisma y MySQL** en el backend, siguiendo principios de **Clean Code**, escalabilidad y buenas prácticas de desarrollo.

## Objetivos funcionales

- Crear una landing page atractiva y responsive.
- Mostrar productos destacados en un carrusel o slider.
- Permitir que al hacer clic sobre una imagen del producto se abra un pop up o modal con:
  - nombre del producto,
  - descripción,
  - precio.
- Incluir un menú principal con navegación por rutas:
  - Inicio (`/`).
  - Sobre nosotros (`/about`).
  - Productos (`/products`).
  - Contacto (`/contact`).
- Permitir filtrar productos por categoría.
- Cargar productos con paginación infinita desde el API.
- Mantener una experiencia visual cálida, elegante y orientada a conversiones.

## Stack tecnológico

### Frontend
- React 19 con TypeScript.
- Vite como bundler.
- React Router DOM v7 para navegación con History API.
- Swiper JS para el carrusel de productos.
- CSS Modules para estilos encapsulados.
- Fetch API para consumo del backend.

### Backend
- Next.js (App Router).
- Prisma ORM.
- MySQL (Hostinger).
- TypeScript.

### Herramientas
- pnpm como package manager.
- ESLint y TypeScript para linting y tipos.
- Variables de entorno con `.env.local`.

## Principios de desarrollo

- Escribir componentes pequeños, reutilizables y con una sola responsabilidad.
- Evitar lógica de negocio dentro de componentes de presentación.
- Usar nombres descriptivos para variables, funciones, componentes y archivos.
- Preferir composición sobre componentes demasiado grandes.
- No duplicar código; extraer utilidades, constantes y componentes comunes cuando aparezca repetición.

## Estructura de carpetas

Usar una estructura separada y escalable, organizada por dominio y responsabilidad:

```bash
fronted/
└──src/
    ├── assets/
    │   ├── images/
    │   ├── icons/
    │   └── fonts/
    ├── components/
    │   ├── common/
    │   │   ├── Button/
    │   │   ├── Modal/
    │   │   ├── Navbar/
    │   │   ├── ProductCard/
    │   │   └── CategoryFilter/
    │   ├── layout/
    │   │   ├── Header/
    │   │   ├── Footer/
    │   │   └── Section/
    │   └── ui/
    ├── pages/
    │   └── Home/
    ├── sections/
    │   ├── Hero/
    │   ├── About/
    │   ├── Products/
    │   └── Contact/
    ├── hooks/
    ├── services/
    ├── data/
    ├── types/
    ├── constants/
    ├── utils/
    ├── styles/
    │   ├── globals.css
    │   ├── variables.css
    │   └── reset.css
    ├── routes/
    ├── App.tsx
    └── main.tsx
```

### Reglas sobre la estructura

- `components/` debe contener componentes reutilizables.
- `sections/` debe contener bloques específicos de la landing page.
- `pages/` debe contener vistas o páginas completas.
- `hooks/` debe almacenar lógica reutilizable de React.
- `services/` debe contener llamadas a API, integración con datos o lógica externa.
- `data/` debe contener datos estáticos o mock de productos.
- `types/` debe contener interfaces y tipos de TypeScript.
- `constants/` debe almacenar textos fijos, rutas, enlaces y valores repetidos.
- `utils/` debe contener funciones puras reutilizables.
- `styles/` debe concentrar estilos globales y variables compartidas.

## Convenciones de código

- Usar TypeScript en todos los componentes y utilidades.
- Definir interfaces para props y modelos de datos.
- Evitar `any`.
- Usar funciones puras cuando sea posible.
- No mezclar presentación con lógica compleja.
- Mantener archivos cortos y enfocados.
- Si un componente crece demasiado, dividirlo en subcomponentes.

## Modelo de producto

Cada producto debe tener como mínimo:

```ts
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
};
```

### Respuesta del API de productos

```ts
type ProductsResponse = {
  currentPage: number;
  sizePage: number;
  totalItem: number;
  data: Product[];
};
```

### Navegación

```ts
type NavItem = {
  label: string;
  path: string;
  sectionId: string;
};
```

## Comportamiento del carrusel o slider

- Debe mostrar productos de forma visual y atractiva.
- Debe ser responsive.
- Debe permitir navegación por flechas, puntos o swipe si aplica.
- Debe evitar re-renderizados innecesarios.
- Las imágenes deben incluir texto alternativo descriptivo.
- El componente debe ser accesible desde teclado y usable en dispositivos móviles.
- Debe implementar paginación infinita: cargar la siguiente página automáticamente cuando el usuario se aproxime a los últimos 3 slides.
- Debe consumir productos desde el API del backend.

## Comportamiento del modal

Al hacer clic en una imagen del slider:

- Se debe abrir un modal centrado.
- Debe mostrar:
  - imagen ampliada,
  - nombre del producto,
  - descripción,
  - precio.
- Debe poder cerrarse con:
  - botón visible de cierre,
  - clic fuera del modal si el diseño lo permite,
  - tecla Escape.
- Debe mantener el foco dentro del modal mientras esté abierto.
- Debe devolver el foco al elemento que lo abrió al cerrarse.

## Menú principal

El menú principal debe ser estático y fijo en la parte superior si el diseño lo requiere.

### Opciones requeridas

- Inicio.
- Sobre nosotros.
- Productos.
- Contacto.

### Reglas del menú

- Debe ser responsive.
- Debe usar rutas reales con History API (ej: `/`, `/about`, `/products`, `/contact`).
- Debe mantener scroll suave automático al navegar entre secciones.
- Debe soportar deep linking (acceso directo a rutas como `/products`).
- Debe mantenerse coherente con la identidad visual de Gozzo.
- Debe incluir estados visuales para hover, focus y active.

## Secciones de la landing page

### Inicio
Presentación breve de Gozzo, propuesta de valor y llamado a la acción.

### Sobre nosotros
Descripción del emprendimiento, propósito, estilo de atención y enfoque en detalles para ocasiones especiales.

### Productos
Galería o carrusel con productos destacados, tarjetas visuales y acceso al modal informativo.

### Contacto
Formulario o información de contacto, redes sociales, WhatsApp o correo.

## Estilo visual

- El sitio debe transmitir calidez, cercanía y elegancia.
- Usar una paleta visual coherente con regalos, celebraciones y momentos especiales.
- Priorizar legibilidad, contraste adecuado y jerarquía visual clara.
- Las imágenes deben ser protagonistas.
- No sobrecargar el diseño con demasiados efectos o animaciones.

## API y Servicios

### Endpoints del Backend

- `GET /api/products` - Obtiene productos con paginación y filtro opcional por categoría.
  - Parámetros: `page` (número), `limit` (número), `category` (opcional).
  - Respuesta: `{ currentPage, sizePage, totalItem, data: Product[] }`
- `GET /api/products/:id` - Obtiene un producto específico por ID.
- `GET /api/categories` - Obtiene todas las categorías disponibles.

### Variables de Entorno

El frontend utiliza variables de entorno para configurar la URL del API:

```bash
# frontend/.env.local
VITE_API_URL=http://localhost:3000
```

### Servicios del Frontend

- `productService` - Maneja las llamadas HTTP al API de productos.
  - `getProducts(page, limit, category)` - Obtiene productos con paginación.
  - `getProductById(id)` - Obtiene un producto por ID.
  - `getCategories()` - Obtiene lista de categorías.

### Hooks Personalizados

- `useProducts` - Hook para manejar el estado de productos con paginación infinita.
  - Parámetros: `initialCategory`, `pageSize`.
  - Retorna: `products`, `loading`, `error`, `hasMore`, `loadMore`, `refresh`, `setCategory`, `currentCategory`.
- `useScrollToSection` - Hook para scroll automático a secciones al navegar entre rutas.

### Componentes de UI

- `CategoryFilter` - Componente para filtrar productos por categoría.
  - Props: `categories`, `currentCategory`, `onCategoryChange`.

## Accesibilidad

- Todas las imágenes deben tener `alt` descriptivo.
- Los botones deben tener etiquetas claras.
- El modal debe ser navegable con teclado.
- Se deben respetar contrastes mínimos de legibilidad.
- Los elementos interactivos deben mostrar estado de foco visible.

## Reglas para archivos y nombres

- Usar nombres en PascalCase para componentes React.
- Usar nombres en camelCase para funciones y variables.
- Usar nombres en kebab-case solo para archivos de assets si el proyecto lo define.
- No crear archivos con nombres genéricos como `Component1.tsx` o `NewFile.tsx`.
- Mantener la co-localización de estilos, tipos y pruebas cuando tenga sentido.

## Buenas prácticas de mantenimiento

- Separar datos, UI y lógica.
- Reutilizar componentes base.
- Documentar decisiones importantes en comentarios breves solo cuando aporten claridad.
- Evitar estilos inline salvo casos puntuales.
- No introducir dependencias innecesarias.
- Mantener el código listo para crecer a futuras páginas o catálogo ampliado.

## Criterios de calidad

Antes de considerar una tarea terminada, verificar que:

- La landing page funciona correctamente en desktop y móvil.
- El slider muestra productos sin errores.
- El modal abre y cierra correctamente.
- El menú tiene las cuatro opciones requeridas.
- El código respeta TypeScript y estructura limpia.
- No hay duplicación evidente de lógica o estilos.
- La experiencia visual coincide con la identidad de Gozzo.

## Recomendación para nuevas tareas

Cuando se agreguen nuevas funcionalidades, seguir este orden:

1. Definir tipos y datos.
2. Crear componentes reutilizables.
3. Crear o actualizar la sección correspondiente.
4. Agregar estilos globales o locales.
5. Verificar accesibilidad y responsive.
6. Revisar limpieza y consistencia del código.

## Nota final

Todo cambio debe preservar una arquitectura clara, escalable y fácil de entender para futuras iteraciones del proyecto Gozzo.
