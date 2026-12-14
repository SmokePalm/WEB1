# 🥊 Full Contact · Boss Final (Next.js)

> «Servidor y cliente, unidos por fin.» Misión 6 · Framework Next.js.

Para el Boss Final retomé el torneo de la Misión 4, pero ahora como una aplicación **Next.js 16 con App Router**. Hay una portada con los favoritos del público, un **cartel** con todos los luchadores (filtrable por categoría), una **ficha por luchador** en `/luchadores/[slug]` donde puedes apoyarle, y un **formulario de inscripción**. Los datos los sirve mi propio mini-API hecho con **Route Handlers** (`app/api/luchadores`).

Stack: Next.js 16.5 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4 y Zod. Tests con Vitest y React Testing Library.

**Producción (Vercel):** https://web-1-phi-neon.vercel.app

## Cómo ejecutarlo

Necesitas Node.js 20 o superior.

```bash
cd Tema6/Mision6
npm install
npm run dev        # http://localhost:3000
npm test   # 28 tests con Vitest
npm run lint
npm run build      # build de producción (y npm start para arrancarlo)
```

Los datos están en memoria, así que al reiniciar el servidor vuelven los 6 luchadores de ejemplo. Cada consulta tarda 0,6 s a propósito para que se vea el `loading.tsx`.

## Rutas

| URL | Qué es | Tipo |
| --- | --- | --- |
| `/` | Portada con los 3 luchadores con más apoyos | Server Component (dinámica) |
| `/luchadores` | El cartel, con filtro `?categoria=medio` | Server Component, lee `searchParams` |
| `/luchadores?caida=1` | Simula que el servidor se cae → `error.tsx` | |
| `/luchadores/[slug]` | Ficha del luchador (`/luchadores/carmen-topuria`) | Server Component + `BotonApoyo` (cliente) |
| `/inscripcion` | Formulario para apuntarse | Server Component + `FormularioInscripcion` (cliente) |
| cualquier otra | Mi página 404 (`app/not-found.tsx`) | |

### Mi API (Route Handlers)

| Método | Ruta | Respuesta |
| --- | --- | --- |
| GET | `/api/luchadores?categoria=pesado` | 200 `{ luchadores: [...] }`, 400 si la categoría no existe |
| POST | `/api/luchadores` | 201 con el luchador creado, 409 si el nombre ya está, 422 con los errores por campo, 400 si no es JSON |
| GET | `/api/luchadores/[slug]` | 200 con el luchador, 404 si no existe |
| POST | `/api/luchadores/[slug]/apoyos` | 200 `{ apoyos }`, 404 si no existe |

La propia app los consume desde el navegador: el **formulario** hace `POST /api/luchadores` y el botón **Apoyar** hace `POST /api/luchadores/[slug]/apoyos`. Los GET se pueden probar abriendo la URL en el navegador.

## Cómo está organizado

```
Tema6/Mision6/src/
├── app/
│   ├── layout.tsx                  # Layout raíz: <html lang="es">, cabecera con el menú y pie
│   ├── page.tsx                    # Portada
│   ├── not-found.tsx               # 404 general
│   ├── globals.css                 # Tailwind + mis tokens (@theme)
│   ├── inscripcion/page.tsx
│   ├── luchadores/
│   │   ├── layout.tsx              # Layout anidado: lista lateral de luchadores
│   │   ├── error.tsx               # Error de todo /luchadores (Client Component)
│   │   ├── (listado)/page.tsx      # /luchadores (el grupo no cambia la URL)
│   │   ├── (listado)/loading.tsx   # Esqueleto mientras carga el cartel
│   │   └── [slug]/
│   │       ├── page.tsx            # Ficha + generateMetadata + notFound()
│   │       └── not-found.tsx       # «Ese luchador no está en el cartel»
│   └── api/luchadores/
│       ├── route.ts                # GET y POST
│       ├── route.test.ts
│       └── [slug]/route.ts, [slug]/apoyos/route.ts
├── components/
│   ├── EnlaceActivo.tsx            # 'use client' (usePathname)
│   ├── BotonApoyo.tsx              # 'use client' (useState + onClick + fetch)
│   ├── FormularioInscripcion.tsx   # 'use client' (formulario + useRouter)
│   └── TarjetaLuchador.tsx         # Server Component
└── lib/
    ├── reglas.ts                   # Categorías, esquema Zod y funciones puras (lo puede usar el cliente)
    └── torneo.ts                   # Los datos en memoria: solo servidor
```

## Cómo funciona

### App Router y layouts anidados

Hay dos layouts. El **raíz** (`app/layout.tsx`) pone la cabecera y el pie en todas las páginas. El **anidado** (`app/luchadores/layout.tsx`) añade la lista lateral con todos los luchadores. Cuando paso de un luchador a otro solo cambia la parte derecha: el layout no se vuelve a montar, así que la lista lateral no parpadea ni pierde el scroll.

La ruta dinámica es `app/luchadores/[slug]/page.tsx`. El `slug` sale del nombre (`Íker Ngannou` → `iker-ngannou`) con la función `crearSlug`, que quita tildes y todo lo que no sea letra o número. En Next 16 `params` es una promesa, así que hago `const { slug } = await params`.

El listado está dentro de la carpeta `(listado)`. Los paréntesis hacen un grupo de rutas que no cambia la URL. Lo hice para que su `loading.tsx` no envuelva también la ficha: si lo pusiera en `luchadores/`, la ficha empezaría a enviarse antes de llamar a `notFound()` y la página de «no encontrado» llegaría con estado 200 en vez de 404.

### Server Components vs Client Components

Todo es Server Component por defecto. Solo llevan `'use client'` las tres hojas que necesitan algo del navegador:

| Componente | Por qué es cliente |
| --- | --- |
| `EnlaceActivo` | Usa `usePathname()` para marcar en rojo la página actual |
| `BotonApoyo` | Tiene estado (`useState`), un `onClick` y hace `fetch` |
| `FormularioInscripcion` | Estado de errores y envío, `onSubmit` y `useRouter()` para ir a la ficha |

Las páginas (`page.tsx`) y los layouts son `async` y piden los datos directamente con `await`, sin `useEffect`. Por ejemplo, la ficha es Server Component y dentro pinta `<BotonApoyo slug=... apoyosIniciales=... />`: el servidor le pasa solo datos (texto y números), nunca funciones.

También separé `lib/reglas.ts` (categorías, esquema Zod, funciones puras) de `lib/torneo.ts` (los datos). El formulario importa solo `reglas.ts`, así que los datos del servidor no viajan al navegador.

### Data fetching y errores

- **`notFound()`**: si el slug no existe, la ficha llama a `notFound()` y Next pinta `luchadores/[slug]/not-found.tsx` con un 404. Una URL que no casa con nada va a `app/not-found.tsx`.
- **`error.tsx`**: si falla la carga de datos (lo simulo con `/luchadores?caida=1`, que hace que `listarLuchadores` lance un error), se ve `luchadores/error.tsx` con un botón **Reintentar**. Es Client Component porque tiene un `onClick`. Como está en `luchadores/`, la cabecera y la lista lateral siguen funcionando.
- **`loading.tsx`**: mientras llega el cartel salen 4 tarjetas grises que laten.
- **`generateMetadata`**: el título de la pestaña es el nombre del luchador.
- La portada lleva `export const dynamic = "force-dynamic"`. Sin eso, Next la genera una sola vez en el build y los favoritos nunca cambiarían aunque la gente apoye.

### Los Route Handlers

Cada `route.ts` exporta una función por método (`GET`, `POST`) y responde con `NextResponse.json(datos, { status })`. El `POST /api/luchadores` hace esto:

1. Lee el cuerpo con `request.json()`; si no es JSON, 400.
2. Lo valida con `inscripcionSchema.safeParse()` (Zod). Si falla, 422 con los errores por campo, que el formulario pinta debajo de cada input.
3. Si ya hay alguien con el mismo slug, 409 («Ya hay un luchador inscrito con ese nombre»).
4. Si todo va bien, lo guarda y devuelve 201. El formulario entonces hace `router.push` a la ficha nueva y `router.refresh()`.

El esquema comprueba que el peso entre en la categoría elegida (no te puedes apuntar a pluma con 95 kg). Mientras escribes el peso, el formulario te dice qué categoría te toca.

Los datos se guardan en `globalThis` y no en una constante del módulo, porque las páginas y los Route Handlers se empaquetan por separado y cada uno tendría su copia.

## ★ Tests (puntos extra U7)

28 tests con Vitest y React Testing Library (`npm test`):

- **`lib/reglas.test.ts`**: casos límite. `crearSlug` con tildes, eñes, espacios dobles y un nombre hecho solo de símbolos; `categoriaParaPeso` justo en 60 kg (frontera entre pluma y ligero), 44,9 y 151 kg; `porcentajeVictorias` con 0 combates (no divide entre 0); el esquema rechaza 95 kg en ligero y un peso vacío.
- **`api/luchadores/route.test.ts`**: llamo a las funciones `GET` y `POST` con un `Request` de verdad y miro el estado y el JSON: 200, 400, 201, 409 (también si cambian tildes y mayúsculas), 422 y 404. Antes de cada test reinicio los datos.
- **`components/BotonApoyo.test.tsx`**: con `fetch` simulado, al pulsar se ve el número que devuelve el servidor; si responde 500, sale el aviso y el contador no cambia.
- **`components/FormularioInscripcion.test.tsx`**: la pista de categoría, los errores del servidor debajo de cada campo con `aria-invalid`, que un peso vacío se manda como `null` (y no como 0, el fallo que me señalaron en la M4) y que con 201 navega a la ficha.

Para comprobar que los tests sirven de algo, cambié a propósito el formulario para que mandara `Number(peso)` en vez de `null` y el test correspondiente se puso en rojo.

## Despliegue en Vercel

1. En vercel.com → **Add New → Project** → importar el repositorio `SmokePalm/WEB1`.
2. En **Root Directory** elegir `Tema6/Mision6` (el repo tiene todas las misiones).
3. **Deploy**. Vercel detecta Next.js y hace `next build`.

Ojo: en Vercel cada instancia tiene su propia memoria, así que las inscripciones y los apoyos se pierden al redesplegar o cuando la función se duerme. Para un torneo de verdad haría falta una base de datos.

## Uso de IA

**Modo:** con agente de código. **Herramienta:** Claude Code (modelo Claude Opus 5.5).

**Instrucciones que le di:**

- Le pegué el enunciado completo de la M6 y le pedí que construyera el Boss Final en `Tema6/Mision6` con el mismo formato que las otras misiones (varios commits, README con Uso de IA y Autopsia).
- Me propuso hacerlo de CashMates (la landing de la M5); le dije que no, que quería **Full Contact**, el torneo de la M4.
- Que todo fuera nivel de clase: lo de los apuntes de la Unidad 6 y 7, sin librerías nuevas aparte de Zod (que ya usé en la M4), sin `next/font` (no entra en el temario) y **sin Cache Components**.
- Que no repitiera los fallos que me señalaron en la M4 (por ejemplo, que un peso vacío se convertía en 0 con `z.coerce` o que había `role="alert"` en cada error).
- Que hiciera también los tests con Vitest para los puntos extra.

**Dónde se equivocó y cómo lo detecté:**

| Error | Cómo lo vi | Arreglo |
| --- | --- | --- |
| Creó el proyecto con `create-next-app --yes`, que deja `cacheComponents: true` y `partialPrefetching: true` en `next.config.ts`. Es justo la trampa de los apuntes: funciona en `dev` y falla en `build`. | Revisando `next.config.ts` con los apuntes al lado. | Quitar las dos opciones (primer commit). |
| Al inscribir a alguien, te llevaba a su ficha pero **no aparecía en la lista lateral**. | Probando el flujo en el navegador: inscribí a «Lucía Fernández» y no estaba en la lista. El layout de `/luchadores` estaba guardado en la caché del navegador. | `router.refresh()` después del `router.push`. |
| La primera versión del formulario importaba de `lib/torneo.ts`, que tiene los datos en memoria: se habrían ido al bundle del navegador. | Repasando qué importa cada `'use client'`. | Separar `lib/reglas.ts` (lo que sí puede ir al cliente) de `lib/torneo.ts`. |
| En el `GET` del Route Handler pasaba `categoria` (un `string`) a una función que espera `"pluma" \| "ligero" \| ...`. | `npx tsc --noEmit` dio error. | Comprobar con `esCategoria()` antes de usarla. |
| Al instalar Vitest, `npm` falló por un conflicto entre `@types/node@20` (lo pone `create-next-app`) y Vite 8. | El error `ERESOLVE` de npm. | Subir `@types/node` a la 22 en vez de usar `--force`. |
| En los tests de componentes salían errores de «Found multiple elements»: los componentes de un test seguían montados en el siguiente. | Los tests fallaban. | Sin `globals: true`, Testing Library no limpia sola: añadí `cleanup()` en `setupTests.ts`. |
| En `package.json` dejó `"test": "vitest"`, que en una terminal normal arranca en modo watch y no termina. | La corrección de la Arena tardaba mucho y revisé el `package.json`: en la M4 tenía `vitest run`. Al final la corrección terminó bien (la lentitud era de la Arena), pero lo dejé arreglado por si acaso. | `"test": "vitest run"` y el modo watch aparte en `npm run test:watch`, como recomiendan los apuntes para CI. |
| Los apuntes dicen que `error.tsx` recibe `reset`. En la documentación de Next 16.5 que viene en `node_modules/next/dist/docs` (lo indica `AGENTS.md`) aparece `retry`, que vuelve a pedir los datos; `reset` solo quita el error. | Le pedí que comprobara la versión instalada en vez de fiarse de lo que recordaba. | Usar `retry` y dejarlo comentado en `error.tsx`. |

**Cómo lo comprobé:**

- `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores. En el build se ve qué rutas son estáticas (`○`) y cuáles dinámicas (`ƒ`).
- Con `npm start` probé cada URL: `/luchadores/no-existe` y `/nada` dan **404**, `/api/luchadores?categoria=xx` da **400**, y un POST con 95 kg en pluma da **422**.
- En el navegador: filtrar por categoría, pasar de un luchador a otro (la lista lateral no se recarga), apoyar, el error con `?caida=1` y Reintentar, el formulario con errores y una inscripción completa. También en móvil (390 px).
- El test que puse en rojo a propósito (ver la sección de tests).

## Autopsia

**1. Las páginas no llaman a mi propia API con `fetch`, sino a las funciones de `lib/torneo.ts`.**
Las páginas son Server Components y ya están en el servidor, así que llamo directamente a `listarLuchadores()` y `obtenerLuchador()`, que son las mismas funciones que usan los Route Handlers. **Alternativa descartada:** hacer `fetch("http://localhost:3000/api/luchadores")` desde la página. Sería una petición HTTP del servidor a sí mismo, necesitaría la URL completa (que cambia en Vercel) y durante el `build` no hay ningún servidor escuchando. La API la uso donde sí tiene sentido: desde el navegador (formulario y botón de apoyo).

**2. La inscripción va por un Route Handler y no por una Server Action.**
Para una mutación interna como esta, los apuntes recomiendan Server Actions (`<form action={inscribir}>` con `useActionState`), y con eso el formulario funcionaría incluso sin JavaScript. **Lo descarté** porque el enunciado pide un Route Handler consumido desde la propia app, y así el mismo `POST /api/luchadores` lo podría usar otra app (por ejemplo, una app móvil del torneo). A cambio tuve que escribir yo el `fetch`, el estado de «Inscribiendo…» y la navegación con `router.push`.

**3. (Extra) Datos en memoria en vez de una base de datos.** Es lo que hacemos en los ejercicios de clase y basta para la misión, pero en Vercel los datos no se comparten entre instancias ni sobreviven a un redespliegue.
