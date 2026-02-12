const total = document.querySelector("#total")
const filtros = document.querySelector("#filtros")
const catalogo = document.querySelector("#productos")


const mostrarProductos =(productos) => {

    catalogo.innerHTML = "";

    productos.forEach( producto =>{
        const div = document.createElement("div")
        div.classList.add("card")

        const img = document.createElement("img")
        img.setAttribute("src", producto.portada)
        img.setAttribute("alt",producto.titulo)

        const div2 = document.createElement("div")
        div2.classList.add("card-body")

        const h5 = document.createElement("h5")
        h5.classList.add("card-title")
        h5.textContent = producto.titulo

        const a = document.createElement("a")
        a.classList.add("btn")
        a.classList.add("btn-outline-danger")
        a.textContent = ("Ver mas")
        a.href = `detalle.html?id=${producto.id}`;

        

        div2.appendChild(h5)
        div2.appendChild(a)

        div.appendChild(img)
        div.appendChild(div2)

        catalogo.appendChild(div)
    })

}

const mostrarFiltros = (categorias) =>{

    const li = document.createElement("li")
    li.textContent = "Todo"
    li.classList.add("nav__li")
    li.addEventListener("click", () => mostrarProductos(productos))
    filtros.appendChild(li)

    categorias.forEach(categoria =>{

    const li = document.createElement("li")
    li.textContent = categoria
    li.classList.add("nav__li")
    li.addEventListener("click", () => filtrarProductos(categoria))
    filtros.appendChild(li)
    })
}

const filtrarProductos = (categoria) =>{
    const productoFiltrado = productos.filter(producto => producto.categoria.includes(categoria))
    mostrarProductos(productoFiltrado)
}



//LOCAL STORAGE DE CARRITO Y PRODUCTO




let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const actualizarCarrito = () => {
    let total = 0;
    carrito.forEach(producto => total += producto.precio);
    document.querySelector("#total").textContent = total;
}

const actualizarContador = () => {
    document.querySelector("#cantProductos").textContent = carrito.length;
}


actualizarCarrito();
actualizarContador();

mostrarFiltros(categorias)
mostrarProductos(productos)