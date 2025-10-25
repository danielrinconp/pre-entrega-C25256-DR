//Consultar todos los productos
export async function getProducts(){
    try{
        
        const response = await fetch("https://fakestoreapi.com/products",{
            method: "GET"
        })

        const data = await response.json()
        console.log("Los productos son: ")
        data.map((producto) =>{
            console.log(producto)
        })

    }catch(error){
        console.log(error)
    }
}

//Consultar un producto especifico
export async function getSingleProduct(id){
    try{

        const response = await fetch(`https://fakestoreapi.com/${id}`,{
            method: "GET"
        })

        const data = await response.json()
        console.log(`El producto seleccionado es`, data)

    }catch(error){
        console.log(error)
    }
}

//Crear un producto nuevo
export async function postProduct(producto){
    try{
        const response = await fetch("https://fakestoreapi.com/products",{
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(producto)
            })

        const data = await response.json()
        console.log("Producto agregado de manera exitosa", data)

    }catch(error){
        console.log(error)
    }
}

//Eliminar un producto
export async function deleteProduct(id){
    try{
        const response = await fetch(`https://fakestoreapi.com/${id}`,{
            method: "DELETE"
        })
        const data = await response.json()
        console.log("Producto eliminado con exito", data)
    }catch(error){
        console.log(error)
    }
}