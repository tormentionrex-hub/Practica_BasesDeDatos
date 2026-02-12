// GET USUARIOS funcion que consulta al endpoint a traves de un fetch,conuslta al API al Endpoint


async function getProductos() {

    try {

        const respuestaServidor = await fetch("http://localhost:3001/productos")


        const datosProductos = await respuestaServidor.json();


        return datosProductos;

    } catch (error) {

        console.error("Error al obtener los productos", error);
    }


}

export { getProductos }



//POST USUARIOS AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO

let baseLink = "http://localhost:3001/productos"


async function postProductos(producto) {

    try {

        const respuesta = await fetch(baseLink, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)

        })

        const datosProductos = await respuesta.json();

        return datosProductos;

    } catch (error) {

        console.error("Error al obtener los productos", error);
    }



}

//PUT


async function putProductos(producto, id) {

    try {

        const respuesta = await fetch(baseLink + "/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)

        })

        const datosProductos = await respuesta.json();

        return datosProductos;

    } catch (error) {

        console.error("Error al actualizar el producto", error);
    }



}





export { postProductos, putProductos }




//DELETE

async function deleteProductos(id){

       try {

        const respuesta = await fetch(baseLink + "/" + id,{
            method:"DELETE",
        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al Eliminar el registro", error);
    }
}

export{deleteProductos}
