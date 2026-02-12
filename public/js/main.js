import { getProductos, postProductos, putProductos, deleteProductos } from "../services/servicios.js";


const nombre = document.getElementById("nombre")
const precio = document.getElementById("precio")
const categoria = document.getElementById("categoria")
const stock = document.getElementById("stock")
const registrar = document.getElementById("registrar")
const productoData = document.getElementById("productoData")

let idActualizar = null;


registrar.addEventListener("click", async function () {

    if (
        nombre.value.trim() === "" ||
        precio.value.trim() === "" ||
        categoria.value.trim() === "" ||
        stock.value.trim() === ""
    ) {
        alert("Llena todos los campos");
        return;
    }

    const producto = {
        nombre: nombre.value,
        precio: precio.value,
        categoria: categoria.value,
        stock: stock.value
    };

    // si estamos editando se realizara PUT
    if (idActualizar !== null) {

        await putProductos(producto, idActualizar);

        idActualizar = null;
        registrar.textContent = "Registrar";

    } else {

        // SI no se esta editando se realizara POST
        await postProductos(producto);

    }

    //  limpiar inputs
    nombre.value = "";
    precio.value = "";
    categoria.value = "";
    stock.value = "";

    //  limpiar pantalla antes de recargar
    productoData.innerHTML = "";

    // volver a mostrar productos
    mostrarProductoPantalla();

});



/////////////////////////////////////////////////////////////////////////////////////////////



async function mostrarProductoPantalla() {

    let productos = await getProductos()

    for (let index = 0; index < productos.length; index++) {


        let contendor = document.createElement("div");

        let h3 = document.createElement("h3");
        h3.textContent = productos[index].nombre + " " + productos[index].precio + " " + productos[index].categoria + " " + productos[index].stock;

        let idEliminar = productos[index].id; //variable para eliminar

        let btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";

        let btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";

        contendor.appendChild(h3);
        contendor.appendChild(btnEditar);
        contendor.appendChild(btnEliminar);

        productoData.appendChild(contendor);


        btnEliminar.addEventListener("click", async function () {
            await deleteProductos(idEliminar);
            productoData.innerHTML = "";
            mostrarProductoPantalla();
        });


        //////////////////////////////////////////////////////////////////////////////////////

        btnEditar.addEventListener("click", async function () {
            // Cargar datos en el formulario
            nombre.value = productos[index].nombre
            precio.value = productos[index].precio
            categoria.value = productos[index].categoria
            stock.value = productos[index].stock

            // Guardar el ID para saber qué registro actualizar
            idActualizar = productos[index].id

            // Cambiar texto del botón para feedback visual
            registrar.textContent = "Actualizar"

            console.log("Editando producto con ID:", idActualizar)
        })


    }

}

mostrarProductoPantalla()