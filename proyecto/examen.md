# Reflexión final · altima.str

**Estudiante:** Ignacio Galindo
**Sitio:** [altimastr.free.nf](https://altimastr.free.nf)
**Fecha:** 16 de diciembre de 2026

## 1. Qué construí y para quién

Construí **altima.str**, la tienda web de mi emprendimiento de gorras New Era originales. La pensé para Carlos, mi proto-persona: un joven de 25 años que busca gorras de colección y casuales, compra desde el celular y quiere ver precio, talla y stock sin tener que preguntar.

El proyecto pasó por varias etapas:

1. Spec de diseño y prototipo en Google Stitch.
2. WordPress real en InfinityFree, con un **tema propio** (`altima-str`) hecho a partir de mi `DESIGN.md`: paleta café, azul marino y rosa, y fuentes Alfa Slab One e Inter.

Hoy el sitio tiene inicio, colección con 8 gorras, blog con 3 entradas, nosotros, preguntas frecuentes, contacto con formulario, políticas de privacidad y de cookies, y un carrito que envía el pedido por WhatsApp.

## 2. Qué aprendí que no sabía antes del curso

- **Cómo funciona un tema de WordPress por dentro:** `header.php`, `footer.php`, `front-page.php` y `style.css` son piezas separadas, y cambiar una afecta a todo el sitio.
- **Para qué sirve cada plugin**, y que hay que elegirlos según un problema real. Por ejemplo, WP Mail SMTP existe porque InfinityFree no envía correos.
- **Qué mide Lighthouse** (rendimiento, accesibilidad, buenas prácticas y SEO) y que una mejora solo cuenta si se mide antes y después.
- **Qué es la caché:** en mi celular seguía viendo la versión antigua del sitio porque W3 Total Cache guardaba una copia para quienes no iniciaron sesión. Desde entonces vacío la caché después de cada cambio.
- **Que un respaldo tiene que existir de verdad**, no solo estar explicado, y que antes de subirlo a un repo público hay que ocultar contraseñas y datos personales.

## 3. Lo más difícil y cómo lo resolví

- **El hosting gratuito.** Tuve tres problemas:
  - El formulario no enviaba correos: lo resolví con WP Mail SMTP usando Gmail, y con Flamingo como respaldo de los mensajes.
  - BackWPup no funcionaba: hice el respaldo a mano con phpMyAdmin.
  - El celular mostraba una versión antigua del sitio: lo resolví vaciando la caché.
- **Que Stitch generara bien las pantallas.** Dejó la ficha de producto sin foto, preseleccionó una talla y puso una cabecera distinta en cada pantalla mobile. Lo resolví mejorando mis prompts con instrucciones más precisas, y lo documenté en el QA y en `prompts/01-prototipo-stitch.md`.

## 4. La mejora de la que estoy más orgulloso

El **carrito con pedido por WhatsApp**. Antes, cada gorra llevaba a "Consultar" y el cliente tenía que escribir un mensaje por cada gorra. Ahora agrega varias gorras, elige su talla y envía el pedido completo, con gorras, tallas, total, nombre y comuna, en un solo mensaje.

Le sirve a mi negocio porque **así vendo hoy**: mis ventas se cierran conversando. Además, no necesita plugins ni un hosting pagado, y no bajó el rendimiento (Lighthouse móvil: 98). También me gustó la sección de Nosotros con el video, porque muestra la identidad de la marca: una misma gorra sirve para cualquier estilo.

## 5. Cómo usé la IA y qué decidí yo

Usé **Google Stitch** para el prototipo; el tema y el diseño los elegí yo. Usé **Claude** para pasar ese diseño a WordPress, y con Claude hice los plugins, el carrito, la documentación y el respaldo. También usé IA de imagen y video para el video de Nosotros y las fotos de outfits. Los prompts y lo que cambié después están en [`prompts/`](prompts/).

Varias cosas las corregí yo después de revisar el sitio:

- Cambié las ilustraciones por **fotos reales** de mis gorras.
- Pedí sacar la **cuenta de Instagram** que usaba el sitio, porque era de otra persona.
- Agregué un **aviso de contenido de ejemplo** en la sección Comunidad, para que nadie confunda las reseñas ficticias con clientes reales.
- Pedí arreglar el **botón del carrito en celular**, que se partía en tres líneas.

Son decisiones mías la marca, la paleta, la proto-persona Carlos, qué gorras vender, qué mejora priorizar y qué dejar para la etapa 2.

**Mi opinión honesta:** usé la IA como herramienta para explotar la imaginación que tenía como base de la página: los colores, los diseños y el estilo que quería mostrar. Aprendí a usar WordPress con un poco de facilidad, y me gustaría poder explotar esa imaginación sin necesidad de usar la IA.

## 6. Qué haría distinto si empezara de nuevo

- **Trabajaría primero en Local** y después publicaría. Hice todo directo en producción, así que probé en el sitio en vivo y no tengo un pantallazo de Local.
- **Ordenaría el repo desde el día 1**, con las carpetas de documentación, prompts y respaldo, en vez de ordenarlo al final.
- **Guardaría los prompts a medida que los usaba**, en vez de reconstruirlos después.
- **Planificaría con más tiempo**, para no juntar tantos cambios cerca de la entrega.

## 7. Qué sigue para altima.str

La etapa 2 está en mi [plan de continuidad](documentacion/plan-de-continuidad.md):

- Hosting pagado y dominio propio (altimastr.cl).
- **WooCommerce con pago en línea** (Webpay o Mercado Pago).
- Fotos propias de la marca.
- Reseñas reales de clientes, con su permiso.
- Newsletter de drops.

**¿Lo veo como un negocio real?** Tengo la sensación de que quiero seguir, pero necesito tiempo para desarrollar mis habilidades y concretar bien una página. Por ahora el sitio funcionará como catálogo, pero ya tengo una base para la página final.
