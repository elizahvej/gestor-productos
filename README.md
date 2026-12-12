# Gestor de Productos con Angular

Aplicación web desarrollada en Angular moderno (Standalone Components, Signals, control de flujo nativo `@if`/`@for`, modo zoneless e inyección de dependencias mediante `inject()`) para la gestión CRUD completa de un catálogo de productos conectada a la API REST `peticiones.online`.

## Vista previa en vivo

Puedes probar la aplicación directamente en tu navegador sin instalar dependencias locales a través de StackBlitz:

- **[Abrir proyecto en vivo en StackBlitz](https://stackblitz.com/github/elizahvej/gestor-productos?file=README.md)**

## Requisitos previos

- **Node.js** (v20 LTS o superior)
- **npm** (incluido con Node.js)

## Instalación y ejecución local

1. Clonar o descargar el repositorio e instalar las dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo local:
   ```bash
   ng serve
   ```
   *(También puedes usar `npm start`)*.
3. Abrir el navegador en `http://localhost:4200`.

## Checklist de autoevaluación

- [x] La URL base de la API está en environment.ts, no escrita directamente en el servicio.
- [x] La interfaz del producto existe con el campo _id de tipo string (no number).
- [x] Existe un servicio con los métodos del CRUD: listar, obtener por _id, crear, actualizar y eliminar.
- [x] El cliente HTTP no aparece inyectado en ningún componente ni en ninguna página (solo en el servicio).
- [x] El código no contiene ninguno de los patrones obsoletos enumerados en la sección «Uso de patrones modernos».
- [x] El listado extrae los productos del campo results de la respuesta paginada.
- [x] El listado muestra todos los productos obtenidos del backend.
- [x] Existe una acción para crear un producto nuevo que refresca la lista al completarse.
- [x] La ruta /producto/:id está definida con el _id string como parámetro.
- [x] El detalle carga los datos del producto usando el _id string recibido por la ruta.
- [x] El detalle permite editar el producto y guardar los cambios con PUT.
- [x] El detalle permite eliminar el producto y, tras la confirmación, navega de vuelta al listado.
- [x] Los errores de cada petición se capturan y se muestran al usuario con un mensaje entendible.
