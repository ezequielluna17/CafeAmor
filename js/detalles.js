
const img = document.querySelector("#containerImg")
const detallesDiv = document.querySelector("#datos")
const titulo = document.querySelector("#detallesTitulo")
const descripcion = document.querySelector("#detallesDescripcion")
const precioHTML = document.querySelector("#detallesPrecio")
const AFavoritos = document.querySelector("#agregarFav")
const ACarrito = document.querySelector("#agregarCarrito")

const search = window.location.search
const params = new URLSearchParams(search)
const id = Number(params.get("id")) 


const producto = productos.find(producto => producto.id === id)

img.src = producto.portada
img.alt = producto.titulo


producto.categoria.forEach(categoria => {
    const h4 = document.createElement("h4")
    h4.classList.add("datos__categoria")
    h4.textContent = categoria
    detallesDiv.appendChild(h4)
})

titulo.textContent = producto.titulo
precioHTML.textContent = "$" + producto.precio
descripcion.textContent = producto.descripcion


let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


const agregarCarrito = (id) => {
    const prod = productos.find(producto => producto.id === id);

    carrito.push(prod); 

    localStorage.setItem("carrito", JSON.stringify(carrito));

    actualizarCarrito();
    actualizarContador();
}

const actualizarCarrito = () => {
    let total = 0;

    carrito.forEach(producto => total += producto.precio);

    document.querySelector("#total").textContent = total;
}

const actualizarContador = () => {
    document.querySelector("#productos").textContent = carrito.length;
}

ACarrito.addEventListener("click", () => {
    agregarCarrito(id);
});

actualizarCarrito();
actualizarContador();



AFavoritos.addEventListener("click", () => {

    let favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

    if (!favoritos.some(fav => fav.id === producto.id)) {
        favoritos.push(producto);
    }

    localStorage.setItem("favoritos", JSON.stringify(favoritos));

    window.location.href = "favoritos.html";
});
