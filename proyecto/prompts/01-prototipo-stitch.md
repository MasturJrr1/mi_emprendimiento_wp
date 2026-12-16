# Prompt 1 · Prototipo en Google Stitch

**Herramienta:** Google Stitch
**Cuándo:** octubre de 2026 (Parcial 02, fase 3 del repo [`mi-emprendimiento`](https://github.com/MasturJrr1/mi-emprendimiento))
**Resultado:** 12 pantallas (Landing, Tienda, Ficha de producto, Carrito, Blog y Artículo, en escritorio y celular)

## Para qué

Necesitaba un prototipo visual de altima.str que respetara mi design system (`DESIGN.md`: paleta café, azul marino y rosa, fuentes Alfa Slab One e Inter) y que respondiera a mi proto-persona, Carlos. Ese prototipo es la base del tema de WordPress de este repo.

## Qué le pedí

Importé `DESIGN.md` al proyecto de Stitch y usé **un prompt por pantalla**, en el mismo proyecto. Este es el de la Landing, que después se convirtió en el home del sitio:

```text
Pantalla: Landing de altima.str, versión desktop. Usa el design system del proyecto.
Objetivo: que Carlos entienda en segundos que altima.str vende gorras New Era originales, vea el drop actual y entre a la tienda.
Componentes, de arriba hacia abajo:
1. navbar.
2. hero-drop: tag-drop "DROP 004 · STOCK LIMITADO", título "CURADO PA' LA CALLE", bajada "Gorras New Era originales: fitted de colección, ediciones especiales y casuales para el día a día.", button-primary "Ver el drop", button-secondary "Ir a la tienda", texto "Quedan 6 unidades · Envío a todo Chile" e imagen grande de una 59FIFTY a la derecha.
3. h2 "Novedades" y fila de 4 card-product: Yankees 59FIFTY Undervisor verde $39.990 (tag "Quedan 2"), Dodgers 9FORTY Tierra $29.990 (tag "Nueva"), Bulls 9FIFTY Snapback 90s $34.990, Red Sox 59FIFTY Low Profile $39.990.
4. form-newsletter: "Entérate primero de cada drop", "Lanzamientos, reposiciones y 10% en tu primera gorra.", input-field "tu@correo.cl", button-primary "Suscribirme", casilla "Acepto recibir correos de altima.str".
5. footer.
```

Los otros 5 prompts siguen el mismo formato y están en [`docs/09-spec-diseno.md`](https://github.com/MasturJrr1/mi-emprendimiento/blob/main/docs/09-spec-diseno.md). Para la versión celular usé un prompt aparte, que pegué en cada pantalla.

## Qué entregó

Las 12 pantallas con mi paleta y mis fuentes. La Landing salió muy cerca de lo que pedí, pero Stitch se equivocó en otras pantallas: dejó la ficha de producto sin foto principal, puso el precio lejos del título, preseleccionó una talla, hizo una cabecera distinta en cada pantalla mobile e inventó un plazo de cambio diferente en la ficha mobile.

## Qué cambié después y por qué

- **Ficha de producto:** agregué al prompt que la foto principal va de frente y que "el contenedor nunca queda vacío", y que el precio va en `headline-md` justo bajo el h1, porque Stitch los había omitido.
- **Talla:** cambié "disabled hasta elegir talla" por "**disabled y ninguna talla preseleccionada**", porque Stitch entendía que podía dejar una talla elegida.
- **Prompt mobile:** describí la navbar con el orden exacto (logo a la izquierda; búsqueda, carrito y hamburguesa a la derecha), porque cada pantalla salía con una cabecera distinta. También pedí que el panel de filtros empiece cerrado y que el footer sea igual en todas.
- **Textos:** agregué "mantén los mismos textos, precios y condiciones de la versión desktop", porque Stitch inventó un plazo de cambio distinto.
- **Al pasarlo a WordPress:** no pegué el HTML de Stitch. Rehíce el diseño como tema propio (ver [prompt 2](02-tema-wordpress.md)), para no tener cabeceras duplicadas ni imágenes alojadas en Google. Cambié los botones del hero por "Ver la colección" y "Comprar novedades", y las gorras por las 8 que realmente vendo.
