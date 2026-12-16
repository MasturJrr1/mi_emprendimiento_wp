# Prompt 2 · Del prototipo a WordPress (tema propio)

**Herramienta:** Claude (con acceso a mi repo de GitHub y a mi navegador)
**Cuándo:** 18 al 24 de noviembre de 2026 (checkpoint y entrega final)
**Resultado:** tema `altima-str`, 6 páginas, 3 entradas del blog, plugins configurados y la documentación del repo

## Para qué

Tenía que pasar mi prototipo de Stitch a un sitio WordPress real en InfinityFree, siguiendo las indicaciones de este repo, sin perder la identidad de altima.str que ya había definido.

## Qué le pedí

Primer mensaje:

> necesito que hagas todo lo que dice este repositorio en wordpress, desde infinity free, te doy permiso a lo que sea excepto a hacer un pull requests

Y enseguida, para que no partiera de cero:

> para tomar en cuenta quiero que lo hagas en base a lo que ya hicimos con altima.STR , si quieres te puedo mandar el design

## Qué entregó

- Un tema propio (`altima-str`) a partir de `tema-base/`, con mi `DESIGN.md`: paleta, fuentes, header, footer, home, blog y páginas.
- Las 6 páginas (Inicio, Colección, Blog, Nosotros, Preguntas frecuentes y Contacto) y 3 entradas del blog con imagen destacada.
- Los plugins de mi `decisiones.md`: Yoast SEO, Contact Form 7, WP Mail SMTP, Flamingo, AddToAny, Joinchat y BackWPup.
- Las mediciones de Lighthouse con mejoras aplicadas (de 91 a 96 en Rendimiento) y la documentación (README, decisiones, plan de continuidad y lighthouse).

## Qué cambié después y por qué

- **Fotos reales:** las gorras salían con ilustraciones. Le mandé fotos reales de mis gorras y pedí ponerlas en el home, la colección y las entradas, en WebP y livianas.
- **`functions.php`:** la IA decía que ese archivo no se debía tocar, pero después de cada cambio el sitio mostraba el CSS antiguo. Le hice ver el problema y se cambió para que el CSS cargue con la versión del tema. Quedó explicado en el README.
- **Instagram:** el sitio usaba la cuenta @altima.club, que es de otra persona. Pedí reemplazarla en todo el sitio para no usar una cuenta ajena.
- **Respaldo:** BackWPup no funcionó en InfinityFree. En vez de dejarlo como si funcionara, documenté el respaldo manual (phpMyAdmin y File Manager) y dejé BackWPup para el hosting de la etapa 2.
- **Correo:** InfinityFree no envía correos con PHP, así que el formulario usa WP Mail SMTP con Gmail, y Flamingo guarda cada mensaje como respaldo.
