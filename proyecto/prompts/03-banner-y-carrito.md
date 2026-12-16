# Prompt 3 · Banner a todo el ancho y carrito

**Herramienta:** Claude (con acceso a mi repo y a mi WordPress desde el navegador)
**Cuándo:** 15 de diciembre de 2026
**Resultado:** tema `altima-str` 1.5 (después 1.8 y 1.9 con ajustes)

## Para qué

El home tenía el hero dentro de una caja y cada gorra llevaba a "Consultar", o sea, al formulario de contacto. Mis clientes compran por mensaje y muchas veces más de una gorra, así que quería que pudieran elegir todas sus gorras y mandar el pedido de una vez.

## Qué le pedí

> quisiera hacer bastantes cambios en la pagina ahora, porque quiero avanzar con mi proyecto asi que lo primero que quiero hacer esa cambiar la imagen en el apartado de inicio donde dice cuarado pa la calle quisiera que fuera un banner que ocupase toda la zona horizontalmente y cambiar la imagen incluyendo esta que te mande. lo siguiente es que quiero tener el apartado de carrito en el cual los clientes puedan elegir todas sus gorras sin complicaciones

Junto con el mensaje mandé la foto para el banner.

## Qué entregó

- **Banner** de "Curado pa' la calle" a todo el ancho, con la foto a la derecha. En celular, la foto queda arriba y el texto abajo.
- **Carrito sin plugins** (`assets/js/carrito.js`):
  - El botón "Consultar" de cada gorra pasa a ser "Agregar al carrito", y las fitted 59FIFTY piden talla.
  - Un panel lateral muestra cantidades y total.
  - El pedido sale como mensaje de WhatsApp, con las gorras, las tallas, el total, el nombre y la comuna.
- Un botón de carrito en el header, con contador.

## Qué cambié después y por qué

- **Pago:** la IA propuso que el carrito **no cobre**, porque InfinityFree no sirve para pagos. Acepté y lo dejé así: el pago en línea con WooCommerce queda para la etapa 2 (ver `plan-de-continuidad.md`).
- **Texto de Colección:** la página todavía decía "toca Consultar". Lo cambié a "elige tu talla, toca Agregar al carrito y envía tu pedido por WhatsApp".
- **Celular:** cuando lo revisé en mi teléfono, el botón "AGREGAR AL CARRITO" se partía en 3 líneas. Pedí arreglarlo y en celular quedó solo "AGREGAR" (tema 1.9).
- **Caché:** en el celular seguía viendo la versión antigua. La causa era la caché de W3 Total Cache, que guarda las páginas para quienes no iniciaron sesión. Desde entonces vacío la caché después de cada actualización, y quedó en el README.
- **Página 404:** al revisar, una dirección inexistente mostraba el Blog vacío. Agregué `404.php` (tema 1.8).
- **Foto del banner:** es referencial para la maqueta. En la etapa 2 la reemplazo por una foto propia, porque una foto de terceros no se puede usar en una tienda real.
