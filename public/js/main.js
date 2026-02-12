import { getProductos, postProductos, putProductos } from "../services/servicios.js";


const nombre = document.getElementById("nombre")
const precio = document.getElementById("precio")
const categoria = document.getElementById("categoria")
const stock = document.getElementById("stock")
const registrar = document.getElementById("registrar")


async function registrarProducto() {

    const producto = {
        nombre: nombre.value,
        precio: precio.value,
        categoria: categoria.value,
        stock: stock.value
    }

    const respuesta = await postProductos(producto)
    console.log(respuesta)

    // Limpiar inputs
    nombre.value = ""
    precio.value = ""
    categoria.value = ""
    stock.value = ""

    mostrarProductoPantalla()

}

registrar.addEventListener("click", registrarProducto)



//Vestimenta



async function mostrarProductoPantalla() {

    productoData.innerHTML = ""
    let productos = await getProductos()

    for (let index = 0; index < productos.length; index++) {

        let h3 = document.createElement("h3");

        let btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";

        h3.textContent = productos[index].nombre + " " + productos[index].precio + " " + productos[index].categoria + " " + productos[index].stock;

        productoData.appendChild(h3);
        productoData.appendChild(btnEditar);

        btnEditar.addEventListener("click", async function () {


            //aqui se hace un procedimiento para obtener los nuevos valores del registro como el ID del registro

            nombre.value = productos[index].nombre
            precio.value = productos[index].precio
            categoria.value = productos[index].categoria
            stock.value = productos[index].stock

            // Obtener los nuevos valores de los inputs
            const nuevoProducto = {
                nombre: nombre.value,
                precio: precio.value,
                categoria: categoria.value,
                stock: stock.value
            }

            // Actualizar el registro usando el ID del producto iterado
            let datoActualizado = await putProductos(nuevoProducto, productos[index].id)

            console.log(datoActualizado)

            // Refrescar la pantalla para ver cambios
            mostrarProductoPantalla()

        })


    }

}

mostrarProductoPantalla()