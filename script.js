// Seleccionar los elementos del DOM
const opcion1 = document.getElementById('opcion1');
const opcion2 = document.getElementById('opcion2');
const opcion3 = document.getElementById('opcion3');
const submenu1 = document.getElementById('submenu1');
const submenu2 = document.getElementById('submenu2');
const submenu3 = document.getElementById('submenu3');
const opcion4 = document.getElementById('opcion4');
const submenu4 = document.getElementById('submenu4');

// Función mostrar submenu
function mostrarSubmenu(submenu) {
  submenu.style.display = 'block';
}

// Función ocultar submenu
function ocultarSubmenu(submenu) {
  submenu.style.display = 'none';
}

// Eventos hover
opcion1.addEventListener('mouseenter', () => mostrarSubmenu(submenu1));
opcion1.addEventListener('mouseleave', () => ocultarSubmenu(submenu1));

opcion2.addEventListener('mouseenter', () => mostrarSubmenu(submenu2));
opcion2.addEventListener('mouseleave', () => ocultarSubmenu(submenu2));

opcion3.addEventListener('mouseenter', () => mostrarSubmenu(submenu3));
opcion3.addEventListener('mouseleave', () => ocultarSubmenu(submenu3));

opcion4.addEventListener('mouseenter', () => mostrarSubmenu(submenu4));
opcion4.addEventListener('mouseleave', () => ocultarSubmenu(submenu4));