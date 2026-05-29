



function mostrarPersonaje(data) {
    const contenedorPost = document.querySelector('#personajes')
    const lista = document.createElement('ul')
    const itemLista = document.createElement('li')
    itemLista.textContent = "nombre: " + data.name 
    const estado = document.createElement('li')
    estado.textContent = "estado: " + data.status 
    const imagen = document.createElement('img')
    imagen.src = data.image
    
    lista.appendChild(itemLista)
    lista.appendChild(estado)

    contenedorPost.appendChild(lista)
    contenedorPost.appendChild(imagen)
}


const boton = document.getElementById("btnPersonaje")

boton.addEventListener("click", () => {

    fetch("https://rickandmortyapi.com/api/character/1")
        .then(response => response.json())
        .then(data => {
            mostrarPersonaje(data)
        })

})
