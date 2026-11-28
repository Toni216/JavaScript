const usuarios = [
    { edad: 17, nombre: 'Nico', plan: 'premium' },
    { edad: 13, nombre: 'Chanchito', plan: 'premium' },
    { edad: 32, nombre: 'Fernanda', plan: 'free' },
    { edad: 25, nombre: 'Felipe', plan: 'gold' },
];

function cuantosPremium(usrs) {
    const premium = usrs.filter(u => u.plan !== 'free');
    return premium.length;
}

function cuantosMayores(usrs) {
    const mayor = usrs.filter(u => u.edad >= 18);
    return mayor.length;
}

console.log(cuantosPremium(usuarios));
console.log(cuantoMayores(usuarios));