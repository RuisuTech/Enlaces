# Cuarto de Enlaces — Perfil de enlaces sociales

## Descripción

Tarjeta de enlaces personales de **Jose Luis Guzman** con la piel visual del sistema de diseño de [RuisuTech](https://kit.ruisu.tech), portado de [ruisu.tech](https://ruisu.tech): un cuarto oscuro, una luz azul que persigue al cursor y superficies de vidrio con bordes de 1px.

El nombre nace de esa misma metáfora: cada enlace es un rincón del cuarto. Originalmente inspirado en el desafío *Social links profile* de [Frontend Mentor](https://www.frontendmentor.io), el proyecto evolucionó a una pieza propia del ecosistema: mismo propósito (reunir los enlaces en un solo lugar), estética editorial nocturna.

## Características

- **Cuarto oscuro ambiental**: halos azules, haz de luz, viñeta y grano sutil en capas fijas.
- **Luz que sigue al cursor**: halo azul tenue con interpolación suave (`useLamp`); se apaga en dispositivos táctiles y con `prefers-reduced-motion`.
- **Superficie de vidrio**: tarjeta translúcida con `backdrop-filter`, borde de 1px y realce azul al hover.
- **Tipografía editorial**: Cormorant Garamond para títulos, Plus Jakarta Sans para lectura y JetBrains Mono para índices, etiquetas, metadatos y botones.
- **Enlaces con feedback**: filas con índice numérico, subrayado animado y flecha `↗`; los enlaces pendientes muestran la etiqueta `Pronto`.
- **Copiar enlace**: botón pill con confirmación en vivo (`aria-live`) y respaldo para navegadores sin Clipboard API.
- **Mobile-first y accesible**: desde 320px sin scroll horizontal, foco visible azul, textos alternativos y objetivos táctiles cómodos.
- **Una sola lógica de marca**: paleta noche/tinta/azul y tres voces tipográficas, sin colores extra.

## Tecnologías

- **React 18** + **TypeScript** — UI con tipado estático
- **Vite 5** — Bundler con plugin React-SWC
- **Tailwind CSS 3.4** — Utilidades y tokens del sistema
- **Google Fonts** — Cormorant Garamond, Plus Jakarta Sans y JetBrains Mono

## Tokens del sistema

| Token | Valor | Uso |
|-------|-------|-----|
| Noche | `#080b12` | Fondo del cuarto |
| Tinta | `#eef2fb` | Títulos y texto principal |
| Lectura | `#b6c2d9` | Cuerpo de texto |
| Tenue | `#8b9ab4` | Metadatos y etiquetas |
| Azul | `#60a5fa` | Único acento |
| Azul vivo | `#93c5fd` | Índices, focos y estados activos |
| Vidrio | `rgba(15, 23, 42, 0.45)` | Superficie de tarjeta |
| Borde | `rgba(148, 163, 184, 0.12)` | Bordes de 1px |

Radios: `1.4rem` en tarjeta, `0.95rem` en filas, `99px` en píldoras.

## Instalación

**Requisitos**: Node.js y npm

```bash
git clone https://github.com/RuisuTech/MiEnlace.git
cd MiEnlace
npm install
npm run dev
```

## Estructura

```
src/
├── components/
│   ├── Perfil.tsx    # Avatar, nombre, ubicación y descripción
│   └── Links.tsx     # Fila de enlace con índice, subrayado y flecha
├── App.tsx           # Composición: cuarto, luz, tarjeta y footer
├── useLamp.ts        # Halo azul que sigue al cursor
├── index.css         # Tokens, base y componentes del sistema RuisuTech
├── App.css           # Estilos propios de la app
└── main.tsx          # Entry point
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción (`tsc -b && vite build`) |
| `npm run lint` | Verificar código con ESLint |
| `npm run preview` | Vista previa del build |

## Accesibilidad y rendimiento

- Contraste AA/AAA sobre fondo noche y superficies de vidrio.
- Navegación completa por teclado con `:focus-visible` azul de 2px y offset de 4px.
- `prefers-reduced-motion` desactiva animaciones, transiciones y la luz del cursor.
- Sin dependencias de UI ni librerías de animación: solo React y CSS.

## Despliegue y subdominio

Subdominio recomendado: **`cuarto.ruisu.tech`** (corto y alineado con el nombre). Si prefieres que sea descriptivo, `enlaces.ruisu.tech` funciona como alias.

1. Publica el build (`dist/`) en Vercel, Netlify o Cloudflare Pages.
2. En el panel del hosting, agrega `cuarto.ruisu.tech` como dominio personalizado.
3. En el DNS de `ruisu.tech`, crea un registro `CNAME`:

```
cuarto   CNAME   <destino-que-indique-tu-hosting>
```

4. Espera la propagación y la emisión del certificado TLS (automática en los tres hostings).

## Enlaces

- [ruisu.tech](https://ruisu.tech)
- [portfolio.ruisu.tech](https://portfolio.ruisu.tech)
- [Sistema de diseño](https://kit.ruisu.tech)

## Autor

**Jose Luis Guzman** — [GitHub](https://github.com/RuisuTech)
