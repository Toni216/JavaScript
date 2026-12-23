function sumaTodo(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('El parámetro no es un array.')
    }
    return arr.reduce((acc, el) => {
        if (typeof el !== 'number' || Number.isNaN(el)) {
            throw new Error(`Elemento ${el} no es un número.`)
        }
        return acc + el;
    });
}

try {
    console.log(sumaTodo([1, 2, 3, 'Rajoy']))
} catch (e) {
    console.log(e.message);
}

console.log('despues del try catch')