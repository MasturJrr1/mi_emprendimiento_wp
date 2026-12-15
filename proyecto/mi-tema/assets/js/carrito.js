/**
 * carrito.js — carrito de altima.str (tema v1.5).
 *
 * Cómo funciona:
 * - Busca todas las tarjetas .tarjeta-producto del sitio (inicio y Colección)
 *   y cambia su botón "Consultar" por "Agregar al carrito".
 * - Las gorras Fitted (59FIFTY) piden talla antes de agregarse.
 * - El carrito se guarda en el navegador del cliente (localStorage), así no se
 *   pierde al cambiar de página.
 * - Al finalizar, el pedido se envía como mensaje de WhatsApp con el detalle,
 *   el total, el nombre y la comuna del cliente.
 *
 * No necesita plugins. Para cambiar el número de WhatsApp, edita functions.php
 * (altimaCarrito.whatsapp). Si está vacío, usa el número configurado en Joinchat.
 */
(function () {
	'use strict';

	var CONFIG = window.altimaCarrito || {};
	var CLAVE = 'altima_carrito_v1';
	var TALLAS = ['6 7/8', '7', '7 1/8', '7 1/4', '7 3/8', '7 1/2', '7 5/8', '7 3/4', '7 7/8', '8'];

	var items = leer();
	var panel, cuerpo, pie, fondo;

	/* ---------- utilidades ---------- */

	function leer() {
		try {
			var datos = JSON.parse(localStorage.getItem(CLAVE) || '[]');
			return Array.isArray(datos) ? datos : [];
		} catch (e) { return []; }
	}

	function guardar() {
		try { localStorage.setItem(CLAVE, JSON.stringify(items)); } catch (e) { /* modo privado: sigue en memoria */ }
	}

	function pesos(n) { return '$' + Math.round(n).toLocaleString('es-CL'); }

	function precioANumero(txt) { return parseInt(String(txt).replace(/[^\d]/g, ''), 10) || 0; }

	function slug(txt) {
		return String(txt).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
			.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
	}

	function el(tag, attrs, hijos) {
		var nodo = document.createElement(tag);
		Object.keys(attrs || {}).forEach(function (k) {
			if (k === 'texto') { nodo.textContent = attrs[k]; }
			else if (k === 'clase') { nodo.className = attrs[k]; }
			else { nodo.setAttribute(k, attrs[k]); }
		});
		(hijos || []).forEach(function (h) { if (h) { nodo.appendChild(h); } });
		return nodo;
	}

	function totalUnidades() { return items.reduce(function (s, i) { return s + i.cantidad; }, 0); }
	function totalPrecio() { return items.reduce(function (s, i) { return s + i.cantidad * i.precio; }, 0); }

	function numeroWhatsApp() {
		var n = String(CONFIG.whatsapp || '').replace(/\D/g, '');
		if (n) { return n; }
		var jc = document.querySelector('.joinchat[data-settings]');
		if (jc) {
			try { n = String(JSON.parse(jc.getAttribute('data-settings')).telephone || '').replace(/\D/g, ''); } catch (e) { n = ''; }
		}
		if (!n && window.joinchat_obj && window.joinchat_obj.settings) {
			n = String(window.joinchat_obj.settings.telephone || '').replace(/\D/g, '');
		}
		return n;
	}

	/* ---------- tarjetas de producto ---------- */

	function leerProducto(tarjeta) {
		var nombreEl = tarjeta.querySelector('.nombre, h3');
		var imgEl = tarjeta.querySelector('.imagen img, img');
		var lineaEl = tarjeta.querySelector('.meta span');
		var nombre = nombreEl ? nombreEl.textContent.trim() : 'Gorra';
		var linea = lineaEl ? lineaEl.textContent.trim() : '';
		return {
			id: slug(nombre),
			nombre: nombre,
			linea: linea,
			precio: precioANumero((tarjeta.querySelector('.precio') || {}).textContent || ''),
			img: imgEl ? (imgEl.currentSrc || imgEl.src) : '',
			fitted: /fitted|59fifty/i.test(linea + ' ' + nombre)
		};
	}

	function selectorTalla(valor, clase) {
		var s = el('select', { clase: clase, 'aria-label': 'Talla' });
		s.appendChild(el('option', { value: '', texto: 'Elige tu talla' }));
		TALLAS.forEach(function (t) {
			var o = el('option', { value: t, texto: 'Talla ' + t });
			if (t === valor) { o.selected = true; }
			s.appendChild(o);
		});
		return s;
	}

	function prepararTarjetas() {
		document.querySelectorAll('.tarjeta-producto').forEach(function (tarjeta) {
			if (tarjeta.dataset.carritoListo) { return; }
			tarjeta.dataset.carritoListo = '1';

			var producto = leerProducto(tarjeta);
			if (!producto.precio) { return; } // sin precio no se puede vender

			var talla = null;
			if (producto.fitted) {
				talla = selectorTalla('', 'talla');
			}

			var boton = el('button', { type: 'button', clase: 'boton boton-agregar' });
			var textoBoton = function (t) { boton.innerHTML = t === 'Agregar al carrito' ? 'Agregar<span class="texto-largo"> al carrito</span>' : ''; if (t !== 'Agregar al carrito') { boton.textContent = t; } };
			textoBoton('Agregar al carrito');
			boton.addEventListener('click', function () {
				if (talla && !talla.value) {
					talla.focus();
					talla.style.borderColor = 'var(--color-error)';
					textoBoton('Elige talla');
					setTimeout(function () { textoBoton('Agregar al carrito'); talla.style.borderColor = ''; }, 1800);
					return;
				}
				agregar(producto, talla ? talla.value : '');
				boton.classList.add('agregado');
				textoBoton('✓ Agregada');
				setTimeout(function () { boton.classList.remove('agregado'); textoBoton('Agregar al carrito'); }, 1500);
			});

			var viejo = tarjeta.querySelector('a.boton');
			if (viejo) {
				viejo.replaceWith(boton);
			} else {
				tarjeta.appendChild(boton);
			}
			if (talla) { boton.parentNode.insertBefore(talla, boton); }
		});
	}

	/* ---------- acciones del carrito ---------- */

	function clave(id, talla) { return id + '|' + (talla || ''); }

	function agregar(producto, talla) {
		var k = clave(producto.id, talla);
		var existente = items.filter(function (i) { return clave(i.id, i.talla) === k; })[0];
		if (existente) {
			existente.cantidad += 1;
		} else {
			items.push({ id: producto.id, nombre: producto.nombre, precio: producto.precio, img: producto.img, fitted: producto.fitted, talla: talla || '', cantidad: 1 });
		}
		cambio();
		var b = document.querySelector('[data-abrir-carrito]');
		if (b) { b.classList.remove('salto'); void b.offsetWidth; b.classList.add('salto'); }
	}

	function cambiarCantidad(index, delta) {
		items[index].cantidad += delta;
		if (items[index].cantidad < 1) { items.splice(index, 1); }
		cambio();
	}

	function cambiarTalla(index, talla) {
		var item = items[index];
		var otro = items.findIndex(function (i, j) { return j !== index && i.id === item.id && i.talla === talla; });
		if (otro > -1) {
			items[otro].cantidad += item.cantidad;
			items.splice(index, 1);
		} else {
			item.talla = talla;
		}
		cambio();
	}

	function cambio() {
		guardar();
		actualizarContador();
		pintar();
	}

	function actualizarContador() {
		var n = totalUnidades();
		document.querySelectorAll('[data-contador-carrito]').forEach(function (c) { c.textContent = n; });
	}

	/* ---------- panel ---------- */

	function crearPanel() {
		fondo = el('div', { clase: 'carrito-fondo' });
		fondo.addEventListener('click', cerrar);

		var cerrarBtn = el('button', { type: 'button', clase: 'carrito-cerrar', 'aria-label': 'Cerrar carrito', texto: '×' });
		cerrarBtn.addEventListener('click', cerrar);

		cuerpo = el('div', { clase: 'carrito-cuerpo' });
		pie = el('div', { clase: 'carrito-pie' });

		panel = el('aside', { clase: 'carrito-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Tu carrito', 'aria-hidden': 'true' }, [
			el('div', { clase: 'carrito-cabecera' }, [el('h2', { texto: 'Tu carrito' }), cerrarBtn]),
			cuerpo,
			pie
		]);

		document.body.appendChild(fondo);
		document.body.appendChild(panel);

		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && document.body.classList.contains('carrito-abierto')) { cerrar(); }
		});
	}

	function abrir() {
		pintar();
		document.body.classList.add('carrito-abierto');
		panel.setAttribute('aria-hidden', 'false');
		var c = panel.querySelector('.carrito-cerrar');
		if (c) { c.focus(); }
	}

	function cerrar() {
		document.body.classList.remove('carrito-abierto');
		panel.setAttribute('aria-hidden', 'true');
		var b = document.querySelector('[data-abrir-carrito]');
		if (b) { b.focus(); }
	}

	function pintar() {
		if (!cuerpo) { return; }
		cuerpo.innerHTML = '';
		pie.innerHTML = '';

		if (!items.length) {
			var ir = el('a', { clase: 'boton', href: CONFIG.coleccion || '/coleccion/', texto: 'Ver la colección' });
			cuerpo.appendChild(el('div', { clase: 'carrito-vacio' }, [el('p', { texto: 'Tu carrito está vacío.' }), ir]));
			pie.style.display = 'none';
			return;
		}
		pie.style.display = '';

		items.forEach(function (item, i) {
			var menos = el('button', { type: 'button', 'aria-label': 'Quitar una', texto: '−' });
			var mas = el('button', { type: 'button', 'aria-label': 'Agregar una', texto: '+' });
			menos.addEventListener('click', function () { cambiarCantidad(i, -1); });
			mas.addEventListener('click', function () { cambiarCantidad(i, 1); });

			var quitar = el('button', { type: 'button', clase: 'quitar', texto: 'Quitar' });
			quitar.addEventListener('click', function () { cambiarCantidad(i, -item.cantidad); });

			var detalle;
			if (item.fitted) {
				detalle = selectorTalla(item.talla, '');
				detalle.addEventListener('change', function () { cambiarTalla(i, detalle.value); });
			} else {
				detalle = el('span', { clase: 'detalle', texto: 'Talla ajustable' });
			}

			cuerpo.appendChild(el('div', { clase: 'carrito-item' }, [
				el('img', { src: item.img, alt: '', width: '72', height: '72', loading: 'lazy' }),
				el('div', {}, [
					el('p', { clase: 'nombre', texto: item.nombre }),
					el('span', { clase: 'detalle', texto: pesos(item.precio) + ' c/u' }),
					el('div', { clase: 'fila' }, [detalle, quitar]),
					el('div', { clase: 'fila' }, [
						el('div', { clase: 'cantidad' }, [menos, el('span', { texto: String(item.cantidad) }), mas]),
						el('span', { clase: 'subtotal', texto: pesos(item.precio * item.cantidad) })
					])
				])
			]));
		});

		var nombre = el('input', { type: 'text', id: 'carrito-nombre', autocomplete: 'name', placeholder: 'Ej: Camila Rojas' });
		var comuna = el('input', { type: 'text', id: 'carrito-comuna', autocomplete: 'address-level2', placeholder: 'Ej: Viña del Mar' });
		try {
			var guardado = JSON.parse(localStorage.getItem(CLAVE + '_cliente') || '{}');
			nombre.value = guardado.nombre || '';
			comuna.value = guardado.comuna || '';
		} catch (e) { /* nada */ }

		var error = el('p', { clase: 'carrito-error', role: 'alert' });
		var enviar = el('button', { type: 'button', clase: 'boton', texto: 'Enviar pedido por WhatsApp' });
		enviar.addEventListener('click', function () { finalizar(nombre.value.trim(), comuna.value.trim(), error); });

		var vaciar = el('button', { type: 'button', clase: 'vaciar', texto: 'Vaciar carrito' });
		vaciar.addEventListener('click', function () { items = []; cambio(); });

		[
			el('div', { clase: 'carrito-total' }, [el('span', { texto: 'Total (' + totalUnidades() + (totalUnidades() === 1 ? ' gorra)' : ' gorras)') }), el('span', { texto: pesos(totalPrecio()) })]),
			el('p', { clase: 'carrito-nota', texto: 'El envío se cotiza según tu comuna. Te confirmamos stock y forma de pago por WhatsApp.' }),
			el('label', { 'for': 'carrito-nombre', texto: 'Tu nombre' }), nombre,
			el('label', { 'for': 'carrito-comuna', texto: 'Comuna o ciudad de envío' }), comuna,
			error, enviar, vaciar
		].forEach(function (n) { pie.appendChild(n); });
	}

	function finalizar(nombre, comuna, error) {
		var sinTalla = items.filter(function (i) { return i.fitted && !i.talla; });
		if (sinTalla.length) { error.textContent = 'Elige la talla de: ' + sinTalla.map(function (i) { return i.nombre; }).join(', ') + '.'; return; }
		if (!nombre || !comuna) { error.textContent = 'Completa tu nombre y tu comuna para enviar el pedido.'; return; }
		error.textContent = '';

		try { localStorage.setItem(CLAVE + '_cliente', JSON.stringify({ nombre: nombre, comuna: comuna })); } catch (e) { /* nada */ }

		var lineas = ['¡Hola altima.str! Quiero hacer este pedido:', ''];
		items.forEach(function (i) {
			lineas.push('• ' + i.cantidad + ' x ' + i.nombre + (i.talla ? ' (talla ' + i.talla + ')' : '') + ' — ' + pesos(i.precio * i.cantidad));
		});
		lineas.push('', 'Total: ' + pesos(totalPrecio()), '', 'Nombre: ' + nombre, 'Comuna/ciudad: ' + comuna, '', '¿Me confirman stock y costo de envío?');
		var mensaje = lineas.join('\n');

		var numero = numeroWhatsApp();
		if (numero) {
			window.open('https://wa.me/' + numero + '?text=' + encodeURIComponent(mensaje), '_blank', 'noopener');
		} else {
			// Sin número configurado: copia el pedido y lleva a Contacto.
			if (navigator.clipboard) { navigator.clipboard.writeText(mensaje).catch(function () {}); }
			error.textContent = 'Copiamos tu pedido. Pégalo en el formulario de contacto.';
			setTimeout(function () { window.location.href = CONFIG.contacto || '/contacto/'; }, 1200);
		}
	}

	/* ---------- inicio ---------- */

	function iniciar() {
		crearPanel();
		prepararTarjetas();
		actualizarContador();
		document.querySelectorAll('[data-abrir-carrito]').forEach(function (b) { b.addEventListener('click', abrir); });

		// Si el cliente tiene el sitio abierto en otra pestaña, mantener el carrito igual.
		window.addEventListener('storage', function (e) {
			if (e.key === CLAVE) { items = leer(); actualizarContador(); pintar(); }
		});
	}

	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', iniciar); } else { iniciar(); }
})();
