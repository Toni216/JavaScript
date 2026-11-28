let afuera = 'estoy fuera';

function alcance() {
    afuera = 'estoy dentro';
    function saludo() {}
    var vieja = 'ya no usar';
    let variable = 'Hola mundo';
    const constante = 'Hola Mundo!'
}

console.log(afuera);
alcance()
console.log(afuera)