# Celion Chile - Website de Próxima Apertura

Este es el repositorio oficial del sitio web de **Celion Chile**, una plataforma diseñada para presentar la llegada de la marca al país, enfocada en el bienestar celular y la longevidad.

## 🚀 Tecnologías Principales

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Lenguaje**: [TypeScript](https://www.typescriptlang.org/)
- **UI & Estilizado**:
  - [Material UI (MUI) v7](https://mui.com/)
  - [Emotion](https://emotion.sh/) (Engine de estilizado)
- **Fuentes**: Montserrat y Raleway (vía `next/font`)
- **Gestión de Paquetes**: `pnpm`

## 🏗️ Estructura del Proyecto

```text
src/
├── app/              # Rutas, layouts y metadatos (SEO)
├── components/       # Componentes de React reutilizables
│   ├── layout/       # Header, Footer, etc.
│   └── sections/     # Secciones específicas de la landing (Hero, Longevity)
├── Theme/            # Configuración de colores, tipografía y overrides de MUI
├── ThemeRegistry/    # Registro y proveedor del tema para Next.js App Router
└── assets/           # Imágenes y logos locales
```

## 📏 Estándares de Desarrollo

El proyecto sigue reglas estrictas para mantener un código limpio y profesional:

1.  **Comillas Simples**: Se utilizan estrictamente comillas simples (`'`) para strings en JS/TS. Las comillas dobles (`"`) se reservan para atributos JSX y archivos JSON.
2.  **Principios SOLID**: Cada componente tiene una única responsabilidad.
3.  **MUI v7 Standards**: Uso de las últimas APIs de Material UI, incluyendo el sistema de `Grid` optimizado (`size` prop).
4.  **SEO & Accesibilidad**: Metadatos dinámicos configurados en `layout.tsx` y uso de `next/image` para optimización automática de imágenes.

## 🔧 Configuración y Desarrollo

### Requisitos
- Node.js 18+
- pnpm

### Instalación
```bash
pnpm install
```

### Ejecución en Desarrollo
```bash
pnpm dev
```

### Build para Producción
```bash
pnpm build
pnpm start
```

## 📄 Licencia

Este proyecto es privado para uso de Celion Chile.
