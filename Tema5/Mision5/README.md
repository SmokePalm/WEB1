# 🤝 CashMates · Landing page

> «Utility-first o nada.» Misión 5 · Tailwind CSS.

Para esta misión hice la landing de **CashMates**, el proyecto que estamos haciendo en grupo en Proyectos III: una web para repartir los gastos del piso (o de un viaje) sin discutir. Así la landing tiene contenido real y no un producto de relleno. Está hecha con **React 19 + TypeScript + Vite** y **Tailwind CSS v4**, sin ningún CSS escrito a mano aparte del tema.

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org/) 20.19 o superior.

```bash
cd Tema5/Mision5
npm install
npm run dev      # http://localhost:5173
npm run lint     # ESLint
npm run build    # comprueba los tipos y genera dist/
```

## Qué tiene la página

1. **Cabecera fija** con el logo, los enlaces, el botón «Probar gratis» y el botón de tema 🌙/☀️. En móvil los enlaces van a un menú desplegable.
2. **Hero** con el eslogan «Cuentas claras, relaciones largas.» y un dibujo de la app (un piso con sus gastos, lo que te deben y una hucha) hecho solo con `div`s.
3. **Funciones**: 6 tarjetas con lo que hace CashMates.
4. **Cómo funciona**: 3 pasos sobre fondo verde oscuro.
5. **Opiniones** de usuarios (inventadas).
6. **Preguntas frecuentes** con `<details>`.
7. **Llamada final** y **pie** con enlaces.

## Cómo está organizado

```
Tema5/Mision5/
├── index.html                 # Fuente Quicksand y colores del <body>
└── src/
    ├── index.css              # @import "tailwindcss", modo oscuro y @theme
    ├── main.tsx               # Pone el tema guardado antes de pintar
    ├── App.tsx                # Junta las secciones
    └── components/
        ├── Boton.tsx, TituloSeccion.tsx   # Piezas que se repiten
        ├── Cabecera.tsx, BotonTema.tsx
        ├── Hero.tsx, MockupPiso.tsx
        ├── Funciones.tsx, ComoFunciona.tsx, Opiniones.tsx, Preguntas.tsx
        └── Llamada.tsx, Pie.tsx
```

## Cómo funciona

### Tailwind v4 CSS-first

No hay `tailwind.config.js`. Tailwind entra por el plugin `@tailwindcss/vite` en `vite.config.ts` y en `src/index.css` solo hay `@import "tailwindcss";`, el modo oscuro y el `@theme`.

### Sistema de diseño (`@theme`)

Todos los colores de la página salen del `@theme`, no hay ningún `text-[#...]` suelto:

| Token | Utilidades | Para qué |
| --- | --- | --- |
| `--color-crema` | `bg-crema` | Fondo en claro |
| `--color-tinta`, `--color-salvia` | `text-tinta`, `text-salvia` | Texto normal y secundario |
| `--color-bosque` | `text-bosque`, `bg-bosque` | Titulares y la sección oscura |
| `--color-hoja` | `bg-hoja`, `text-hoja` | Color principal (botones y enlaces) |
| `--color-menta`, `--color-miel` | `bg-menta`, `bg-miel/40` | Acentos y decoración |
| `--color-noche`, `--color-musgo`, `--color-niebla` | `dark:bg-noche`, `dark:bg-musgo`, `dark:text-niebla` | Fondo, tarjetas y texto secundario en oscuro |
| `--font-display` | `font-display` | La fuente Quicksand de la marca |
| `--animate-aparecer` | `animate-aparecer` | La animación del bonus |

Los verdes son los de la presentación de CashMates, pero el verde principal lo oscurecí un poco (`#238e62` → `#1d7a54`) porque el original sobre crema daba 3,6:1 y no llegaba al 4,5:1 del contraste AA. Calculé el contraste de cada pareja de texto y fondo con la fórmula de WCAG de los apuntes: todos pasan de 4,5:1.

Además, los botones salen todos del componente `Boton`, que tiene tres variantes (`principal`, `secundario` y `oscuro`), y los títulos de sección de `TituloSeccion`. Así no repito las mismas clases por toda la página.

### Responsive (mobile-first)

Escribí primero la versión de móvil sin prefijos y luego fui añadiendo breakpoints solo donde el diseño lo pedía:

| Ancho | Qué cambia |
| --- | --- |
| Móvil (base) | Todo en una columna, centrado; los botones del hero ocupan el ancho |
| `sm:` 640px | Las funciones pasan a 2 columnas, los botones del hero se ponen en fila, aparece «Probar gratis» en la cabecera y el pie pasa a 2 columnas |
| `md:` 768px | Aparecen los enlaces de la cabecera (y desaparece el menú), los pasos se ponen en fila y las opiniones en 3 columnas |
| `lg:` 1024px | El hero se parte en 2 columnas (texto y dibujo), las funciones a 3 columnas, el pie a 4 y más espacio vertical |

Lo probé a 390, 820 y 1440 px y en ninguno hay scroll horizontal.

### Flexbox y Grid

- **Grid** cuando hay filas y columnas a la vez: el hero, las tarjetas de funciones (`grid sm:grid-cols-2 lg:grid-cols-3`), las opiniones, el pie y los dos cuadros de «Te deben / Debes».
- **Flex** cuando las cosas van en una sola línea: la cabecera (`flex items-center justify-between`), los botones, la lista de ventajas (`flex-wrap`), cada fila de gasto y los pasos de «Cómo funciona» (`flex-col md:flex-row`).

### Modo oscuro

Con `@custom-variant dark (&:where(.dark, .dark *));` el `dark:` depende de la clase `.dark` en `<html>`. Al entrar, `main.tsx` mira si ya elegiste un tema (`localStorage`) y, si no, usa el del sistema (`prefers-color-scheme`). El botón de la cabecera pone o quita la clase y guarda tu elección. Los colores oscuros también son tokens del `@theme` (`noche`, `musgo`, `niebla`), no grises sueltos.

### ★ Bonus: animación de entrada

La animación está registrada dentro del `@theme`, así que Tailwind crea la utilidad `animate-aparecer`:

```css
--animate-aparecer: aparecer 0.7s ease-out both;
--animate-aparecer-tarde: aparecer 0.7s 0.25s ease-out both;

@keyframes aparecer {
  from { opacity: 0; transform: translateY(1.5rem); }
  to { opacity: 1; transform: translateY(0); }
}
```

El texto del hero sube y aparece y, un momento después, el dibujo de la app (`animate-aparecer-tarde`). Va con `motion-safe:`, así que si alguien tiene activado «reducir movimiento» no se anima.

### Accesibilidad

Etiquetas semánticas (`header`, `nav`, `main`, `section` con su `h2`, `footer`, `figure`/`blockquote`), un solo `h1`, botones de solo icono con `aria-label` o `sr-only`, `aria-expanded` en el menú, `focus-visible:ring` en los botones, emojis decorativos con `aria-hidden` y objetivos táctiles de 44 px (`size-11`, `min-h-11`).

## Uso de IA

**Herramienta:** Claude (Claude Code, modelo Claude Opus 5.5).

**Qué hice con IA:** el código de la landing y este README los generó la IA a partir de los apuntes de la Unidad 5 y de las misiones anteriores. Lo que decidí yo:

- Hacer la landing de CashMates, nuestro proyecto de Proyectos III, y usar los colores y la fuente de nuestra presentación y el eslogan que propuse para el equipo.
- Usar solo lo que hemos dado en clase (CSS-first, `@theme`, `dark:` con `@custom-variant`, breakpoints por defecto) y nada de librerías extra como `clsx` o `tailwind-merge`, porque aquí no hacían falta.
- Mantener la misma estructura que en las otras misiones (`Tema5/Mision5`, React + TypeScript y varios commits pequeños).

**Prompts reales** (copiados tal cual):

> «Hay que hacer ahora esta práctica con todo lo que te pido siempre, fíjate en cómo hiciste las demás y cómo me gusta, solo cosas que se han hecho en clase, que las pueda explicar yo y con commits a mi nombre ya sabes» (con el enunciado y la rúbrica de la misión).

> «vale he entrado en github desktop y me pone que haga pull de 9 cosas lo hago??»

> «me salen cosas en rojo de app.tsx»

Me salían errores en rojo en `App.tsx` porque no había hecho `npm install` después del pull, así que VS Code no encontraba React. Se arregló instalando las dependencias.

> «como veo la pagina»

Con `npm run dev` y abriendo `http://localhost:5173`. Para verla como en el móvil usé las herramientas del navegador (F12 y Ctrl+Shift+M).

**Cómo lo comprobé:**

- `npm run lint` y `npm run build` terminan sin errores.
- Capturas de la página a 390, 820 y 1440 px, en claro y en oscuro, comprobando que no hay scroll horizontal ni errores en la consola.
- El menú móvil se abre y se cierra, el botón de tema cambia y se recuerda al recargar, las preguntas se despliegan y el foco se ve al navegar con el teclado.
- La arranqué en mi ordenador con `npm run dev`, la miré en móvil y en escritorio y revisé cada componente para poder explicarlo en la defensa.

## Autopsia

**1. Modo oscuro con clase `.dark` y botón, en vez de solo `prefers-color-scheme`.**
Con el `dark:` por defecto bastaba el sistema y no hacía falta nada de JavaScript. Lo discutible es que ahora hay código en `main.tsx` y un `localStorage`, y que durante un instante, antes de que cargue el JavaScript, la página puede verse en claro.
*Lo que descarté:* dejar solo el modo del sistema. Es más simple, pero en la defensa no se podría enseñar el cambio sin tocar la configuración del ordenador, y a mucha gente le gusta elegirlo en la propia web.

**2. Un componente `Boton` con variantes en vez de `@apply`.**
Los apuntes recomiendan extraer componentes de React antes que usar `@apply`, y así las clases siguen en el TSX donde se ven. Lo discutible es que `Boton` siempre es un enlace (`<a>`), así que para los botones de verdad (el menú y el tema) tuve que repetir algunas clases de foco.
*Lo que descarté:* una clase `.btn` con `@apply` en el CSS. Se escribe menos, pero es volver al CSS de siempre y las variantes (`hover:`, `dark:`) quedan escondidas en otro archivo.

**3. El dibujo de la app hecho con `div`s y no con una captura.**
Así se adapta al modo oscuro y a cualquier ancho, y es otro ejemplo de Grid y Flex. Lo discutible es que son bastantes clases para algo decorativo.
*Lo que descarté:* poner una imagen PNG de la app. Es más rápido, pero no cambiaría con el modo oscuro y se vería borrosa en pantallas grandes.
