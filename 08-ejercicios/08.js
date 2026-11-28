const usuarios = [
    { edad: 17, nombre: 'Nico', plan: 'premium' },
    { edad: 13, nombre: 'Chanchito', plan: 'free' },
    { edad: 32, nombre: 'Fernanda', plan: 'free' },
    { edad: 25, nombre: 'Felipe', plan: 'gold' },
];

// Obtener los usuarios de pago
console.log(usuarios.filter(u => u.plan !== 'free'))
// Ordenar de mayor a menor edad
console.log(usuarios.sort((a, b) => b.edad - a.edad))
// Devolver el nombre del usuario
// console.log(usuarios.map(u => `
//     <ul>
//     <li>${u.nombre}</li>
//     </ul>
//     `))
// Crear una plantilla HTML

// Imprimirla en consola

/**
 * <ul>
 * <li>Felipe</li>
 * <li>Nico</li>
 * </ul>
 */

const todo = arr => {
    const datos = arr.filter(u => u.plan !== 'free')
            .sort((a, b) => b.edad - a.edad)
            .map(u => `<li>${u.nombre}</li>`)
    return `
    <ul>
        ${datos.join(`
        `)}
    </ul>`
}

console.log(todo(usuarios))