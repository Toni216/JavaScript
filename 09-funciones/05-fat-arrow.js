// function suma (a, b) {
//     return Array.from(arguments)
//         .reduce((acc, el) => acc + el, 0)
//     // let total = 0;
//     // for (let valor of arguments) {
//     //     total += valor;
//     // }
//     // return total;
// }

// Fat arrow functions NO tienen ARGUMENTS
// ni contexto super this
const suma = (a, b) => Array.from(arguments).reduce((acc, el) => acc + el, 0)

console.log(suma(1, 2, 3, 4));