export async function traerpersonajes(){
    const respuesta = await fetch("https://rickandmortyapi.com/api/character");
    if (!respuesta.ok) {
        console.log("Error al consultar la API")    
    }
    else{
        const datos = await respuesta.json();
        return datos.results.slice(0,6);
    }
}