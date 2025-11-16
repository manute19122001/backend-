
 const socket = io();

socket.on('productos', (productos) => {
  const listaProductos = document.getElementById('lista-productos');
  listaProductos.innerHTML = '';

  productos.forEach((producto) => {
    const li = document.createElement('li');
    li.textContent = `${producto.nombre} - ${producto.precio}`;
    listaProductos.appendChild(li);
  });
});

document.getElementById('form-producto').addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const precio = document.getElementById('precio').value;
  const id = Date.now();

  socket.emit('newproducto', { id, nombre, precio });
  document.getElementById('form-producto').reset();
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('eliminar-producto')) {
    const id = e.target.dataset.id;
    socket.emit('eliminarproducto', id);
  }
});

