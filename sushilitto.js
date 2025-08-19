let carrito = [];
let total = 0;

// Abrir y cerrar modales
function abrirModal(id) {
  document.getElementById(id).style.display = "flex";
}
function cerrarModal(id) {
  document.getElementById(id).style.display = "none";
}

// REGISTRO
document.getElementById("formRegistro").addEventListener("submit", function(e){
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  document.getElementById("mensajeRegistro").innerText = "Bienvenido, " + nombre + " 🎉";
});

// CARRITO
function agregarCarrito(nombre, precio) {
  carrito.push({nombre, precio});
  total += precio;
  actualizarCarrito();
  abrirModal('modalCarrito');
}
function actualizarCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";
  carrito.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.nombre} - $${item.precio}`;
    lista.appendChild(li);
  });
  document.getElementById("totalCarrito").textContent = total;
}

// PEDIDO
function validarPedido(event) {
  event.preventDefault();

  const direccion = document.getElementById("direccion").value;
  const telefono = document.getElementById("telefono").value;
  const referencia = document.getElementById("referencia").value;
  const pago = document.querySelector('input[name="pago"]:checked');

  if (!direccion || !telefono || !referencia || !pago) {
    alert("❌ Por favor llena todos los campos y selecciona un método de pago.");
    return;
  }

  cerrarModal('modalDomicilio');
  abrirModal('modalGracias');

  carrito = [];
  total = 0;
  actualizarCarrito();
  document.getElementById("formDomicilio").reset();
}
