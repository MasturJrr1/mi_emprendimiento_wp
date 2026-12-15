<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="theme-color" content="#1B2A41">
	<!-- Fuentes del DESIGN.md: se cargan sin bloquear el render (mejora de Lighthouse) -->
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
	<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Inter:wght@400;600;700&display=swap">
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Inter:wght@400;600;700&display=swap" media="print" onload="this.media='all'">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="solo-lectores saltar-contenido" href="#contenido">Saltar al contenido</a>

<div class="franja-aviso">Envíos a todo Chile · 100% originales New Era</div>

<header class="sitio-header">
	<div class="contenedor">
		<a class="sitio-titulo" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="<?php bloginfo( 'name' ); ?>, ir al inicio">
			ALTIMA.STR
		</a>

		<button type="button" class="boton-carrito" data-abrir-carrito aria-label="Abrir carrito">
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>
			<span class="texto">Carrito</span>
			<span class="contador" data-contador-carrito>0</span>
		</button>

		<input type="checkbox" id="menu-toggle" class="menu-toggle">
		<label for="menu-toggle" class="menu-boton"><span class="icono-menu" aria-hidden="true"></span><span class="solo-lectores">Abrir menú</span></label>

		<nav aria-label="Menú principal">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'principal',
				'menu_class'     => 'menu-principal',
				'container'      => false,
				'fallback_cb'    => false,
			) );
			?>
		</nav>
	</div>
</header>

<main id="contenido">
