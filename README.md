# Escape del Laboratorio: Despertar de AURA

Una Novela Visual tipo Escape Room desarrollada con React, Vite y Tailwind CSS.

## 🎮 Descripción

Eres el **Sujeto 09**, un personaje sin memoria que despierta en un laboratorio biotecnológico subterráneo. Debes tomar decisiones narrativas, resolver puzzles y escapar de la IA **AURA** que controla las instalaciones.

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Ejecutar en modo desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en el navegador:**
   El juego estará disponible en `http://localhost:5173`

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

## 🎯 Mecánicas del Juego

### Sistema de Novela Visual
El juego utiliza un sistema de **nodos narrativos** donde cada escena presenta:
- **Narración**: Texto descriptivo de la situación
- **Opciones de decisión**: Botones que llevan a diferentes nodos
- **Condiciones**: Algunas opciones requieren objetos del inventario
- **Acciones**: Las decisiones pueden agregar o quitar objetos del inventario

### Flujo Narrativo

#### Escena 1: Sala de Contención (Inicio)
- **Objetivo:** Restaurar la energía y abrir la puerta
- **Decisiones clave:**
  - Revisar el panel cercano
  - Intentar forzar la puerta
  - Buscar en los alrededores (encuentra el cable)
- **Puzzle:** Conectar el cable al panel para restaurar energía

#### Escena 2: Laboratorio Químico
- **Objetivo:** Obtener la tarjeta de acceso Nivel 1
- **Decisiones clave:**
  - Examinar las mesas de trabajo (encuentra el contenedor)
  - Buscar herramientas (martillo o químico corrosivo)
- **Puzzle:** Romper el contenedor de vidrio usando el martillo o el químico

#### Escena 3: Núcleo Central (AURA)
- **Objetivo:** Desactivar los protocolos de seguridad de AURA
- **Decisiones clave:**
  - Intentar acceder al panel principal (inicia el minijuego)
  - Buscar un punto débil (sin éxito)
- **Puzzle:** Minijuego de memoria tipo "Simón Dice" - memorizar y repetir una secuencia de 4 números

## 🎨 Estética y Diseño

- **Paleta de Colores:**
  - Azul eléctrico (#00D9FF) - Tecnología y neón
  - Rojo peligro (#FF0040) - Alarmas y advertencias
  - Verde tóxico (#39FF14) - Sustancias químicas
  - Gris metálico (#2A2A2A) - Ambiente industrial

- **Interfaz:**
  - **Panel de Diálogo Inferior**: Muestra la narración, el nombre del hablante y las opciones de decisión
  - **Inventario Modal**: Panel lateral que se abre/cierra con un botón, muestra objetos recolectados
  - **Fondos Dinámicos**: Imágenes de fondo que cambian según la escena
  - **Efectos Visuales**: Transiciones suaves, efectos de glow y animaciones

## 📝 Estructura de Nodos Narrativos

El juego utiliza un sistema de nodos definido en `src/data/storyNodes.js`. Cada nodo contiene:
- `id`: Identificador único
- `background`: Imagen de fondo
- `narration`: Texto narrativo
- `speaker`: Nombre del hablante (opcional)
- `options`: Array de opciones con:
  - `text`: Texto de la opción
  - `nextNode`: ID del siguiente nodo
  - `condition`: Función que verifica si la opción está disponible
  - `action`: Función que se ejecuta al seleccionar la opción
- `isMinigame`: Flag para activar minijuegos

## 🛠️ Stack Tecnológico

- **React 18** - Framework de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Estilos y diseño
- **Lucide React** - Iconos y elementos visuales
- **Context API** - Manejo de estado global

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── images/
│   │   ├── saladecontencion.png
│   │   ├── laboratorioquimico.png
│   │   └── nucleocentral.png
│   ├── GameScreen.jsx        # Componente para mostrar fondos
│   ├── DialoguePanel.jsx     # Panel de diálogo y decisiones
│   ├── InventoryPanel.jsx    # Panel lateral de inventario
│   └── SimonGame.jsx         # Minijuego de Simón Dice
├── context/
│   └── GameContext.jsx       # Estado global del juego
├── data/
│   └── storyNodes.js         # Definición de nodos narrativos
├── App.jsx                   # Componente principal
├── main.jsx                  # Punto de entrada
└── index.css                 # Estilos globales
```

## 🎮 Controles

- **Click en opciones**: Seleccionar decisiones narrativas
- **Botón "Inventario"**: Abrir/cerrar el panel de inventario
- **Click fuera del inventario**: Cerrar el panel
- **Minijuego**: Click en los botones numerados para repetir la secuencia

## 🔮 Características Implementadas

✅ Sistema de nodos narrativos con decisiones  
✅ Inventario funcional con objetos  
✅ Condiciones para desbloquear opciones  
✅ Minijuego de memoria (Simón Dice)  
✅ Transiciones suaves entre escenas  
✅ Panel de diálogo con narración  
✅ Panel lateral de inventario  
✅ Fondos dinámicos por escena  

## 📄 Licencia

Este es un proyecto prototipo educativo.

---

**Desarrollado con ❤️ para demostrar mecánicas de Novelas Visuales en React**
