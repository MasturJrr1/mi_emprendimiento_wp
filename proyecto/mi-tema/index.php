<?php
/**
 * index.php — lista de entradas (la página Blog usa esta plantilla).
 */
get_header();
?>

<section class="cabecera-pagina">
	<div class="contenedor">
		<span class="antetitulo">Cultura de gorra</span>
		<h1><?php echo is_home() && get_option( 'page_for_posts' ) ? esc_html( get_the_title( get_option( 'page_for_posts' ) ) ) : 'Blog'; ?></h1>
		<p>Guías, historia y cuidado de gorras New Era para la comunidad streetwear.</p>
	</div>
</section>

<section class="seccion">
	<div class="contenedor">
		<?php if ( have_posts() ) : ?>
			<div class="grilla-articulos">
				<?php while ( have_posts() ) : the_post(); ?>
					<article class="tarjeta-articulo">
						<div class="imagen">
							<?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); } else { ?><img src="<?php echo esc_url( get_template_directory_uri() . '/assets/img/articulo.svg' ); ?>" alt="" width="640" height="360" loading="lazy"><?php } ?>
						</div>
						<div class="cuerpo">
							<?php $cat = get_the_category(); if ( $cat ) : ?><span class="etiqueta"><?php echo esc_html( $cat[0]->name ); ?></span><?php endif; ?>
							<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
							<p><?php echo esc_html( get_the_date() ); ?></p>
						</div>
					</article>
				<?php endwhile; ?>
			</div>

			<?php the_posts_pagination(); ?>
		<?php else : ?>
			<p>No hay entradas todavía.</p>
		<?php endif; ?>
	</div>
</section>

<?php if ( is_home() && ! is_paged() ) : ?>
<?php
/*
 * Comunidad (v1.6): opiniones, reseñas y outfits.
 * CONTENIDO DE EJEMPLO para la maqueta del proyecto de Duoc UC: los nombres, textos e
 * ilustraciones son ficticios. Reemplazar por reseñas reales (con permiso) antes de usarlo en una tienda real.
 */
$img = get_template_directory_uri() . '/assets/img/';
$outfits = array(
	array( 'img' => 'outfit-poleron-rosa.webp',  'quien' => 'Valentina · ejemplo', 'gorra' => 'Yankees 59FIFTY Rosa Tonal', 'texto' => 'Todo en rosa: polerón oversize y la gorra del mismo tono.' ),
	array( 'img' => 'outfit-chaqueta-cafe.webp', 'quien' => 'Matías · ejemplo',    'gorra' => 'Yankees 59FIFTY Clásica Azul Marino', 'texto' => 'Chaqueta café y gorra marino: clásico que no falla.' ),
	array( 'img' => 'outfit-sweater-crema.webp', 'quien' => 'Sofía · ejemplo',     'gorra' => 'Yankees 59FIFTY Crema Side Patch', 'texto' => 'Sweater de lana y gorra crema pa\' los días nublados.' ),
	array( 'img' => 'outfit-camisa-azul.webp',   'quien' => 'Joaquín · ejemplo',   'gorra' => 'Yankees 9FIFTY Black on Black', 'texto' => 'Gorra al revés con camisa celeste: relajado pero cuidado.' ),
);
$resenas = array(
	array( 'img' => 'yankees-59fifty-rosa-tonal.webp',        'gorra' => 'Yankees 59FIFTY Rosa Tonal',        'estrellas' => 5, 'quien' => 'Camila · ejemplo',  'texto' => 'El tono es justo el de las fotos y la talla 7 1/4 me quedó perfecta siguiendo la guía.' ),
	array( 'img' => 'dodgers-9fifty-stone.webp',              'gorra' => 'Dodgers 9FIFTY Stone',              'estrellas' => 5, 'quien' => 'Benjamín · ejemplo', 'texto' => 'Snapback cómoda, combina con todo. Llegó bien embalada y sin una marca.' ),
	array( 'img' => 'yankees-59fifty-crema-side-patch.webp', 'gorra' => 'Yankees 59FIFTY Crema Side Patch', 'estrellas' => 4, 'quien' => 'Antonia · ejemplo', 'texto' => 'Los bordados son preciosos. Le pongo 4 porque quería otra talla y se demoró en llegar.' ),
);
$opiniones = array(
	array( 'quien' => 'Fernanda · ejemplo', 'texto' => 'La página es súper clara: ves precio, talla y stock sin tener que andar preguntando.' ),
	array( 'quien' => 'Diego · ejemplo',    'texto' => 'Armé el carrito con dos gorras y me respondieron por WhatsApp al tiro. Así da gusto.' ),
	array( 'quien' => 'Isidora · ejemplo',  'texto' => 'No sabía mi talla y me ayudaron a elegir. Se nota que saben de gorras.' ),
);
?>
<section class="seccion comunidad">
	<div class="contenedor">
		<div class="seccion-cabecera">
			<div>
				<span class="antetitulo">Comunidad altima.str</span>
				<h2>Cómo la usan ustedes</h2>
			</div>
		</div>
		<p class="aviso-ejemplo"><strong>Contenido de ejemplo:</strong> estas opiniones, reseñas y outfits son ficticios y fueron creados para la maqueta de un proyecto académico (Duoc UC). Las fotos de outfits fueron generadas con inteligencia artificial. No corresponden a clientes reales.</p>

		<h3 class="comunidad-titulo">Outfits de la comunidad</h3>
		<div class="grilla-outfits">
			<?php foreach ( $outfits as $o ) : ?>
				<figure class="tarjeta-outfit">
					<img src="<?php echo esc_url( $img . $o['img'] ); ?>" alt="<?php echo esc_attr( 'Outfit de ejemplo con gorra ' . $o['gorra'] ); ?>" width="720" height="960" loading="lazy">
					<figcaption>
						<strong><?php echo esc_html( $o['quien'] ); ?></strong>
						<span class="gorra"><?php echo esc_html( $o['gorra'] ); ?></span>
						<?php echo esc_html( $o['texto'] ); ?>
					</figcaption>
				</figure>
			<?php endforeach; ?>
		</div>

		<h3 class="comunidad-titulo">Reseñas de gorras</h3>
		<div class="grilla-resenas">
			<?php foreach ( $resenas as $r ) : ?>
				<article class="tarjeta-resena">
					<img src="<?php echo esc_url( $img . $r['img'] ); ?>" alt="<?php echo esc_attr( $r['gorra'] ); ?>" width="96" height="96" loading="lazy">
					<div>
						<p class="estrellas" aria-label="<?php echo esc_attr( $r['estrellas'] . ' de 5 estrellas' ); ?>"><?php echo esc_html( str_repeat( '★', $r['estrellas'] ) . str_repeat( '☆', 5 - $r['estrellas'] ) ); ?></p>
						<h4><?php echo esc_html( $r['gorra'] ); ?></h4>
						<p>“<?php echo esc_html( $r['texto'] ); ?>”</p>
						<span class="quien"><?php echo esc_html( $r['quien'] ); ?></span>
					</div>
				</article>
			<?php endforeach; ?>
		</div>

		<h3 class="comunidad-titulo">Lo que dicen de la página</h3>
		<div class="grilla-opiniones">
			<?php foreach ( $opiniones as $i => $op ) : ?>
				<blockquote class="tarjeta-opinion tono-<?php echo esc_attr( $i % 3 ); ?>">
					<p>“<?php echo esc_html( $op['texto'] ); ?>”</p>
					<cite><?php echo esc_html( $op['quien'] ); ?></cite>
				</blockquote>
			<?php endforeach; ?>
		</div>
	</div>
</section>
<?php endif; ?>

<?php get_footer(); ?>
