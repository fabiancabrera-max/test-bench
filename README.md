# 🚀 Test Bench

Un proyecto moderno de banco de pruebas construido con React, TypeScript, Material-UI y Tailwind CSS.

## 📋 Descripción

Test Bench es una aplicación de demostración que combina las mejores herramientas del ecosistema React moderno. Sirve como punto de partida para proyectos que requieren una configuración robusta con TypeScript, componentes de UI profesionales, y herramientas de calidad de código.

## ✨ Características

- ⚛️ **React 18** - La última versión de React con soporte para concurrent features
- 🔷 **TypeScript** - Tipado estático para mayor seguridad y mejor experiencia de desarrollo
- 🎨 **Material-UI (MUI)** - Componentes de UI profesionales y accesibles
- 🌈 **Tailwind CSS** - Framework CSS utility-first para estilos rápidos y consistentes
- ⚡ **Vite** - Build tool ultra-rápido con HMR instantáneo
- 🔍 **ESLint** - Linter configurado para detectar problemas en el código
- 💅 **Prettier** - Formateador de código para mantener un estilo consistente
- 🎯 **PostCSS** - Procesamiento de CSS con Autoprefixer

## 🛠️ Tech Stack

| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| React | ^18.3.1 | Framework UI |
| TypeScript | ^5.5.3 | Lenguaje de programación |
| Material-UI | ^5.15.15 | Biblioteca de componentes |
| Tailwind CSS | ^3.4.3 | Framework CSS |
| Vite | ^5.4.1 | Build tool |
| ESLint | ^9.9.0 | Linter |
| Prettier | ^3.2.5 | Formateador |

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd test-bench
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 📜 Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con hot reload |
| `npm run build` | Compila TypeScript y construye la aplicación para producción |
| `npm run lint` | Ejecuta ESLint para detectar problemas en el código |
| `npm run preview` | Previsualiza la build de producción localmente |
| `npm run format` | Formatea el código usando Prettier |

## 📁 Estructura del Proyecto

```
test-bench/
├── src/
│   ├── App.tsx           # Componente principal de la aplicación
│   ├── main.tsx          # Punto de entrada de la aplicación
│   └── vite-env.d.ts     # Definiciones de tipos para Vite
├── public/               # Archivos estáticos
├── index.html            # HTML principal
├── package.json          # Dependencias y scripts
├── tsconfig.json         # Configuración de TypeScript
├── vite.config.ts        # Configuración de Vite
├── tailwind.config.js    # Configuración de Tailwind CSS
├── postcss.config.js     # Configuración de PostCSS
├── eslint.config.js      # Configuración de ESLint
└── .prettierrc           # Configuración de Prettier
```

## 🎨 Desarrollo

### Estándares de Código

Este proyecto utiliza ESLint y Prettier para mantener la calidad y consistencia del código:

- **ESLint**: Detecta problemas potenciales y errores en el código
- **Prettier**: Formatea automáticamente el código según las reglas definidas

Ejecuta `npm run lint` antes de hacer commit para asegurar que tu código cumple con los estándares.

### Estilos

El proyecto combina dos enfoques de estilos:

1. **Material-UI**: Para componentes complejos (botones, cards, grids, etc.)
2. **Tailwind CSS**: Para utilidades y estilos rápidos (spacing, colores, etc.)

Esta combinación permite aprovechar los componentes profesionales de MUI con la flexibilidad de Tailwind.

## 🏗️ Build para Producción

Para crear una build optimizada para producción:

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`.

Para previsualizar la build de producción:

```bash
npm run preview
```

## 🤝 Contribución

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Haz commit de tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Material-UI](https://mui.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
