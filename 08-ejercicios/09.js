const usuarios = [
    { edad: 17, nombre: 'Nico', plan: 'premium' },
    { edad: 13, nombre: 'Chanchito', plan: 'free' },
    { edad: 32, nombre: 'Fernanda', plan: 'free' },
];

const users = [
    { age: 22, name: 'Michael', membership: 'premium'},
    { age: 27, name: 'Kevin', membership: 'free'},
    { age: 29, name: 'Happy pig', membership: 'free'},
]

// Unificar las estructuras de usuarios y users
const unificar = usuarios.map(u => ({
    age: u.edad,
    name: u.nombre,
    membership: u.plan
}))
// Fusionar los array
const fusion = [...users, ...unificar]
// ordenar por edad
const ordenado = fusion.sort((a, b) => a.age - b.age)
// crear plantilla HTML
const lista = ordenado.map(u => `
    <li>Name: ${u.name} Age: ${u.age}</li>
    `);
const html = `
<ul>
    ${lista.join('')}
</ul>`
/**
 * <li>Nombre: name, Edad: age</li>
 */
// imprimir la lista en consola

console.log(unificar)
console.log(fusion)
console.log(ordenado)
console.log(lista)
console.log(html)