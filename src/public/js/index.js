const socket = io();

const form = document.getElementById('prodForm');
const productList = document.getElementById('productList');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const price = document.getElementById('price').value;
    socket.emit('newProduct', { title, price }); // Enviamos por socket
});

socket.on('updateProducts', (products) => {
    productList.innerHTML = '';
    products.forEach(p => {
        productList.innerHTML += `
            <p>${p.title} - $${p.price} <button onclick="deleteProd('${p.id}')">Eliminar</button></p>
        `;
    });
});

function deleteProd(id) {
    socket.emit('deleteProduct', id);
}