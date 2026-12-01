const usuario = {
    nombre: 'Nicolas',
    ciudadanias: ['Chile', 'Colombia', 'New Zealand'],
    mostrarCiudadanias() {
        this.ciudadanias.forEach(function (ciudadania) {
            console.log(ciudadania)
        })
    }
};

usuario.mostrarCiudadanias();