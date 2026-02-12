const contenedor = document.querySelector("#favoritosContainer");
const favoritos = JSON.parse(localStorage.getItem("favoritos")) || [];

favoritos.forEach(producto => {
    const card = document.createElement("div");
    card.classList.add("card__fav");

    const img = document.createElement("img")
    img.setAttribute("src", producto.portada)
    img.setAttribute("alt", producto.titulo)
    img.classList.add("img__fav")


    const h3 = document.createElement("h3")
    h3.classList.add("h3__fav")
    h3.textContent = producto.titulo


    card.appendChild(img)
    card.appendChild(h3)
    contenedor.appendChild(card);
});
