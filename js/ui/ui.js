export function mostrarPersonajesWeb(contenedor, lista) {
  contenedor.innerHTML = "";
  for (const personaje of lista) {
    const { name, species, status, image } = personaje;
    contenedor.innerHTML += `
        <div class = "col-md-4">
        <article class="card h-50 shadow - sm">
        <img src = "${image}" class = "card-img-top w-50 "  alt = "${name}"/>
        <div class ="card-body">
        <h2 class = "mb-0">${name}</h2> 
        <p>${species}</p>
        <p>${status}</p>
        </div>
        </article>
        </div>
        `;
  }
}
