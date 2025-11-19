# Frontend - Dashboard de Evaluaciones

Frontend desarrollado con React + TypeScript + Vite para visualizar evaluaciones docentes.

## 🚀 Tecnologías

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **Recharts** - Librería de gráficos
- **Axios** - Cliente HTTP
- **React Router** - Navegación (preparado para futuras rutas)

## 📦 Instalación

```bash
npm install
```

## 🛠️ Desarrollo

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

**Nota:** Asegúrate de que el backend esté corriendo en `http://localhost:8000`

## 🏗️ Build para producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── ProfesorSelector.tsx
│   │   ├── ProfesorStats.tsx
│   │   ├── PromediosPorCategoriaChart.tsx
│   │   └── PromediosPorActorChart.tsx
│   ├── pages/              # Páginas principales
│   │   └── Dashboard.tsx
│   ├── services/           # Servicios API
│   │   ├── api.ts
│   │   └── profesorService.ts
│   ├── types/              # Tipos TypeScript
│   │   └── api.ts
│   ├── config/             # Configuración
│   │   └── api.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Componentes Principales

### Dashboard
Página principal que orquesta todos los componentes.

### ProfesorSelector
Dropdown para seleccionar un profesor de la lista.

### ProfesorStats
Tarjeta con estadísticas generales del profesor (promedio, evaluaciones, etc.).

### PromediosPorCategoriaChart
Gráfico de barras mostrando promedios por categoría.

### PromediosPorActorChart
Gráfico de radar mostrando promedios por tipo de evaluador.

## 🔌 Conexión con el Backend

El frontend se conecta al backend mediante Axios. La URL base se configura en `src/config/api.ts`:

```typescript
export const API_BASE_URL = 'http://localhost:8000/api/v1';
```

Para cambiar la URL en producción, usa variables de entorno:

```bash
VITE_API_URL=https://tu-api.com/api/v1
```

## 📊 Funcionalidades

- ✅ Listado de profesores
- ✅ Selección de profesor
- ✅ Visualización de promedio general
- ✅ Gráfico de barras por categoría
- ✅ Gráfico de radar por tipo de evaluador
- ✅ Tabla detallada de categorías
- ✅ Estados de carga y error
- ✅ Diseño responsive
- ✅ Colores dinámicos según calificación

## 🎨 Paleta de Colores

- **Primary**: Azul (`#0ea5e9`)
- **Success**: Verde (promedio >= 4.5)
- **Info**: Azul (promedio >= 4.0)
- **Warning**: Amarillo (promedio >= 3.5)
- **Danger**: Rojo (promedio < 3.5)
