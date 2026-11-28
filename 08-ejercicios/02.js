const miArray = [
    "Hola",
    12,
    "Mundo",
    {},
    { id: 15 },
    ['lala'],
]

function dividePorTipo(arr) { 
    return {
        numeros: arr.filter(t => typeof(t) === "number"),
        strings: arr.filter(t => typeof(t) === "string"),
        objetos: arr.filter(t => typeof(t) === "object")
    }
}

const nuevoArray = dividePorTipo(miArray);
console.log(nuevoArray)
