const usuarios = [
    { edad: 17, nombre: 'Nico', plan: 'premium' },
    { edad: 13, nombre: 'Chanchito', plan: 'premium' },
    { edad: 32, nombre: 'Fernanda', plan: 'free' },
    { edad: 25, nombre: 'Felipe', plan: 'gold' },
];

function obtenerMayor(arr) {
    return arr.reduce((a, b) => a.edad > b.edad ? a : b)
}

const mayor = obtenerMayor(usuarios);
console.log(mayor)