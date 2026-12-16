# Respaldo del sitio altima.str

**Fecha del respaldo:** 16 de diciembre de 2026
**Sitio:** [altimastr.free.nf](https://altimastr.free.nf) (InfinityFree)

## Qué contiene

| Parte | Dónde está |
|---|---|
| **Base de datos** (páginas, entradas, ajustes, menús, plugins, mensajes de Flamingo y SEO) | [`altima-str-db-2026-12-16.sql`](altima-str-db-2026-12-16.sql), exportada con phpMyAdmin (Exportar > Rápido > SQL) |
| **Tema** `altima-str` 2.0 | [`../altima-str.zip`](../altima-str.zip) y el código en [`../mi-tema/`](../mi-tema/) |
| **Medios** (imágenes de las entradas, video de Nosotros y su portada) | [`../documentacion/img/blog/`](../documentacion/img/blog/) y [`../medios/`](../medios/) |

Los plugins no van en el respaldo: se reinstalan desde el directorio de WordPress con las versiones de la tabla del [README principal](../../README.md#plugins-instalados).

## Datos ocultos en esta copia

El repositorio es público, así que antes de subir la base de datos reemplacé estos valores por `X` o por marcadores del mismo largo (así los datos serializados de WordPress siguen siendo válidos):

- Correos personales (el mío y el de quien escribió por el formulario).
- El hash de la contraseña del usuario administrador y sus sesiones activas.
- La contraseña de aplicación de Gmail y la clave de cifrado de WP Mail SMTP.
- `secret_key`, tokens de BackWPup y las direcciones IP de los registros.

**La copia completa, sin ocultar nada, la guardo fuera de GitHub** (en mi computador y en Google Drive).

## Cómo restaurarlo

1. Instala WordPress en el servidor nuevo y crea una base de datos vacía.
2. En phpMyAdmin, selecciona esa base de datos, ve a **Importar** y sube `altima-str-db-2026-12-16.sql`. Las tablas usan el prefijo `wpvb_`, así que en `wp-config.php` pon `$table_prefix = 'wpvb_';`.
3. Si el dominio cambia, reemplaza `https://altimastr.free.nf` por la dirección nueva (por ejemplo, con el plugin Better Search Replace).
4. Sube el tema (`altima-str.zip`) en **Apariencia > Temas > Añadir nuevo > Subir tema** y actívalo. Sube los medios a `wp-content/uploads/` respetando las carpetas `2026/11/` y `2026/12/`.
5. **Por los datos ocultos de esta copia:**
   - Recupera el acceso del admin con **¿Olvidaste tu contraseña?**, o cambiando `user_pass` en phpMyAdmin (función `MD5`).
   - Vuelve a poner el correo y la contraseña de aplicación de Gmail en **WP Mail SMTP > Ajustes**.
6. Vacía la caché en **Rendimiento > Vaciar todo el caché** y revisa las 6 páginas, el carrito y el formulario.

El paso a paso completo de respaldo y reinstalación está en el [README principal](../../README.md#respaldo-y-reinstalación-en-otro-servidor).
