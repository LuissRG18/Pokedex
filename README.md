# Pokédex - Aplicación React con Vite

Una aplicación interactiva de Pokédex construida con **React**, **Vite**, **Bootstrap** y **TypeScript**, que permite explorar y gestionar una colección de Pokémons con modo claro/oscuro.

## 🎯 Características

- ✅ **30 Pokémons cargados desde PokéAPI** — Lista inicial de 30 pokémons obtenidos de la API pública
- ✅ **Tarjetas dinámicas** — Cada pokémon muestra su imagen oficial, nombre y tipos
- ✅ **Modo claro/oscuro** — Toggle de tema con persistencia en localStorage
- ✅ **Agregar pokémons** — Input controlado para añadir nuevos pokémons con búsqueda en la API
- ✅ **Eliminar pokémons** — Botón para eliminar tarjetas de la lista
- ✅ **Marcar favoritos** — Toggle de favoritos con visual destacado (★)
- ✅ **Reordenar lista** — Botones para subir y bajar pokémons en la lista
- ✅ **Ver detalles** — Toggle para mostrar información adicional de cada pokémon
- ✅ **Diseño responsivo** — Adaptable a desktop, tablet y móvil
- ✅ **Estilos modernos** — CSS con variables temáticas y animaciones suaves

## 🛠️ Tecnologías

- **React 19** — Librería UI
- **Vite 7** — Bundler y dev server
- **TypeScript** — Tipado estático
- **Bootstrap 5** — Framework CSS
- **Context API** — Manejo de estado del tema
- **PokéAPI** — API pública para datos de pokémons

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## 🚀 Scripts disponibles

```bash
npm run dev       # Iniciar desarrollo
npm run build     # Construir para producción
npm run preview   # Vista previa
npm run lint      # Ejecutar linter
```

## 📁 Estructura

```
src/
├── components/
│   ├── PokemonBoard.tsx
│   ├── PokemonCard.tsx
│   ├── PokemonForm.tsx
│   └── ThemeToggle.tsx
├── context/
│   └── ThemeContext.tsx
├── App.tsx
└── App.css
```

## 📝 Requisitos cumplidos

✅ Estructura mínima (3+ componentes)  
✅ Props entre componentes  
✅ Estado con useState  
✅ Funcionalidad interactiva  
✅ Estilos CSS  
✅ Integración con API  
✅ Modo claro/oscuro  

---

**Estado:** ✅ Completo | **Fecha:** Nov 2025


## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
