const usuario = {
    nombre: 'Chanchito',
    apellido: 'Feliz',
    get NombreCompleto() {
        return `${usuario.nombre} ${usuario.apellido}`;
    },
    set NombreCompleto(valor) {
        const [nombre, apellido] = valor.split(' ');
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

usuario.NombreCompleto = "Rajoy loco"
console.log(usuario.NombreCompleto);