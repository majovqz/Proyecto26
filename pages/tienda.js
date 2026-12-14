const contenedor = document.getElementById("contenedor-productos");

const catalogo = [
    { id: "perros", titulo: "Perros adultos", precio: 45000, categoria: "Alimento para perros", descripcion: "Pollo y vegetales - 15 kg", imagen: "../img6/producto1.jpeg" },
    { id: "alfombra", titulo: "Alfombra refrigerante", precio: 28000, categoria: "Accesorios", descripcion: "Para perros - Talle M", imagen: "../img6/producto2.jpeg" },
    { id: "gatos", titulo: "Gatos adultos", precio: 18500, categoria: "Alimento para gatos", descripcion: "Carne y batata - 3 kg", imagen: "../img6/producto3.jpeg" },
];

function crearCard(producto) {
    const card = document.createElement("div");
    card.className = "card";
    card.id = producto.id;

    const foto = document.createElement("img");
    foto.src = producto.imagen;
    foto.alt = producto.titulo;

    const nombre = document.createElement("h3");
    nombre.textContent = producto.titulo;

    const categoria = document.createElement("p");
    categoria.className = "categoria";
    categoria.textContent = producto.categoria;

    const precio = document.createElement("p");
    precio.textContent = "$" + producto.precio;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const boton = document.createElement("button");
    boton.textContent = "Agregar";
    boton.addEventListener("click", () => {
        console.log("Agregado: " + producto.titulo);
    });

    card.appendChild(foto);
    card.appendChild(nombre);
    card.appendChild(categoria);
    card.appendChild(precio);
    card.appendChild(descripcion);
    card.appendChild(boton);

    return card;
}

catalogo.forEach(producto => {
    const card = crearCard(producto);
    contenedor.appendChild(card);
});
