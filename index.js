import { deleteProduct, getProducts, getSingleProduct, postProduct } from "./app.js";

console.log("La Aplicacion se ejecutó Satisfactoriamente");


// Input del ususario
const argumentos = process.argv.slice(2)
console.log('Argumentos ingresados:')
console.log(argumentos)

if (argumentos[0] == "GET"){
    console.log("Ingresaste un metodo GET!")
    if (argumentos[1] == "products"){
        console.log("**SE OBTIENEN LOS PRODUCTOS**")
        getProducts()

    }else
    if (argumentos[1].includes("products/")){
        console.log("**SE OBTIENE EL PRODUCTO**")
        getSingleProduct(argumentos[1])

    }else{
        console.log("ERROR: Argumento Invalido <endpoint>")
    }

}else
if (argumentos[0] == "POST"){
    console.log("Ingresaste un metodo POST!")
    if (argumentos[1] == "products" && argumentos.length == 5){
        console.log("**SE CREA EL PRODUCTO NUEVO**")

        const producto = {
            title: argumentos[2],
            price: argumentos[3],
            category: argumentos[4],
        }

        postProduct(producto)
    }else{
        console.log("ERROR: Argumento Invalido <endpoint>")
    }

}else
if (argumentos[0] == "DELETE" && argumentos[1].includes("products/")){
    console.log("Ingresaste un metodo DELETE!")
    console.log("**SE ELIMINA EL PRODUCTO**")

    deleteProduct(argumentos[1])

}else{
    console.log("ERROR: Argumento Invalido <metodo>")
}