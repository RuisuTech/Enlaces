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
