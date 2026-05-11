// SIMULACIÓN DE BASE DE DATOS
let menu = [
    { id: 1, nombre: "Asado de Tira", precio: 65000, cat: "Fuertes", img: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" },
    { id: 2, nombre: "Salmón Rosado", precio: 58000, cat: "Fuertes", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500" },
    { id: 3, nombre: "Volcán de Chocolate", precio: 15000, cat: "Postres", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500" }
];

let carrito = [];
let ventasDia = 0;
let contadorPedidos = 0;

// MODALES
function abrirModal(id) { document.getElementById(id).style.display = 'flex'; }
function cerrarModal(id) { document.getElementById(id).style.display = 'none'; }

// AUTENTICACIÓN
function autenticar() {
    const user = document.getElementById('login-user').value;
    if(user === 'admin') {
        document.getElementById('admin-panel').style.display = 'block';
        document.getElementById('menu-section').style.display = 'none';
        cerrarModal('modal-login');
    } else {
        alert("Acceso denegado.");
    }
}

// RENDERIZAR MENÚ
function renderMenu(filtro = 'Todos') {
    const grid = document.getElementById('menu-grid');
    const items = filtro === 'Todos' ? menu : menu.filter(p => p.cat === filtro);
    
    grid.innerHTML = items.map(p => `
        <div class="card">
            <img src="${p.img}">
            <div class="card-content">
                <h3>${p.nombre}</h3>
                <p class="price">$${p.precio.toLocaleString()}</p>
                <button class="btn-primary" onclick="agregarAlPedido(${p.id})">Añadir</button>
            </div>
        </div>
    `).join('');
}

// GESTIÓN DE PEDIDOS
function agregarAlPedido(id) {
    const plato = menu.find(p => p.id === id);
    carrito.push(plato);
    actualizarCarrito();
}

function actualizarCarrito() {
    const contenedor = document.getElementById('cart-items');
    if(carrito.length === 0) {
        contenedor.innerHTML = '<p class="empty-msg">No hay productos.</p>';
    } else {
        contenedor.innerHTML = carrito.map(p => `<div class="cart-item"><span>${p.nombre}</span><span>$${p.precio.toLocaleString()}</span></div>`).join('');
    }

    const subtotal = carrito.reduce((sum, p) => sum + p.precio, 0);
    const iva = subtotal * 0.19;
    const total = subtotal + iva;

    document.getElementById('subtotal').innerText = `$${subtotal.toLocaleString()}`;
    document.getElementById('iva').innerText = `$${iva.toLocaleString()}`;
    document.getElementById('total').innerText = `$${total.toLocaleString()}`;
}

// CIERRE DE CAJA Y SEGUIMIENTO
function confirmarPedido() {
    if(carrito.length === 0) return;
    
    const total = carrito.reduce((sum, p) => sum + p.precio, 0);
    ventasDia += total;
    contadorPedidos++;

    // Actualizar Módulo de Reportes
    document.getElementById('caja-monto').innerText = `$${ventasDia.toLocaleString()}`;
    document.getElementById('pedidos-count').innerText = contadorPedidos;

    alert("Pedido enviado a cocina. Tracking ID: #"+ Math.floor(Math.random()*1000));
    carrito = [];
    actualizarCarrito();
}

// CRUD: CREAR
function crearNuevoPlato() {
    const n = document.getElementById('crud-nombre').value;
    const p = parseInt(document.getElementById('crud-precio').value);
    const c = document.getElementById('crud-cat').value;

    if(!n || !p) return alert("Datos incompletos");

    menu.push({ id: Date.now(), nombre: n, precio: p, cat: c, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500' });
    renderMenu();
    alert("Plato guardado en la línea base del sistema.");
}
//inicio
// INICIO
renderMenu();