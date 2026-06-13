# Mi Primera Aplicación en React — Cambiador de Tema

Aplicación web construida con **React + Vite** que implementa un perfil de usuario
con cambio de tema claro/oscuro.

## ¿Qué hace?

- Muestra una tarjeta de perfil con avatar, estadísticas e información personal
- Permite cambiar entre **modo claro** y **modo oscuro** con un toggle en el header
- Usa **useState** para manejar el tema activo y actualizar el `className` del `body`
- Incluye tabs interactivos (Sobre mí / Habilidades) con cambio de contenido dinámico
- Botón de like con contador que sube y baja al hacer clic

## Componentes

| Componente | Descripción |
|---|---|
| `App.jsx` | Componente raíz. Maneja el estado del tema y renderiza el layout |
| `ThemeToggle.jsx` | Botón con switch animado para cambiar entre claro y oscuro |
| `Card.jsx` | Tarjeta de perfil con tabs, estadísticas y acciones interactivas |

## Cómo ejecutar

### Requisitos
- Node.js 18+
- npm

### Pasos

```bash
npm install
npm run dev
```

Luego abre http://localhost:5173 en tu navegador.

## Tecnologías

- React 18 con Hooks (useState, useEffect)
- Vite como bundler
- CSS Variables para theming dinámico
- Google Fonts (Inter)