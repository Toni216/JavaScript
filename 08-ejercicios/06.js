function dividePorTipo(arr) {
    return arr.reduce((acc, el) => {
        const tipo = typeof el;
        acc[tipo] = acc[tipo] ? acc[tipo] : [];
        acc[tipo].push(el);
        return acc;
    }, {});
}

const miArray = [
    "Hola",
    false,
    12,
    true,
    "Mundo",
    21,
    17,
    3,
    {},
    { id: 15 },
    ['lala'],
]

let arr = dividePorTipo(miArray);
console.log(arr);