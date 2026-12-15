<?php
/**
 * 404.php — página no encontrada (v1.8).
 * Antes, una URL inexistente mostraba la plantilla del Blog vacía.
 */
get_header();
?>

<section class="cabecera-pagina">
	<div class="contenedor">
		<span class="antetitulo">Error 404</span>
		<h1>Esta gorra no está en la repisa</h1>
		<p>La página que buscas no existe o cambió de dirección.</p>
	</div>
</section>

<section class="seccion">
	<div class="contenedor contenido-texto">
		<p>Puedes volver al inicio, revisar la colección o escribirnos si buscas un modelo en particular.</p>
		<div class="botones" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px">
			<a class="boton" href="<?php echo esc_url( home_url( '/' ) ); ?>">Ir al inicio</a>
			<a class="boton boton-contorno" href="<?php echo esc_url( home_url( '/coleccion/' ) ); ?>">Ver la colección</a>
			<a class="boton boton-contorno" href="<?php echo esc_url( home_url( '/contacto/' ) ); ?>">Contacto</a>
		</div>
	</div>
</section>

<?php get_footer(); ?>
