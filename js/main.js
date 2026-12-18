import { traerpersonajes } from "./api/prueba.js";
import { mostrarPersonajesWeb } from "./ui/ui.js";

const contenedor = document.querySelector("#articulos");
async function mostrarPersonajes() {
  try {
    const personajes = await traerpersonajes();
    const { name, species, status } = personajes[2];
    console.log(name, "-", species, "-", status);
  } catch (error) {
    console.error("Fallo", error.message);
  }
}
mostrarPersonajes();

async function iniciar() {
  try {
    const lista = await traerpersonajes();
    mostrarPersonajesWeb(contenedor, lista);
  } catch (error) {
    contenedor.innerHTML(
      `<div class = "alert-danger " >${error.message} </div>`,
    );
  }
}
iniciar();