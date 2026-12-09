{ // 3.1
    const servidor = "CipolloLand";
    function mostrar() {
        console.log(servidor);
    }
    mostrar(); // undefined X CipolloLand.
}

{ // 3.2
    // function crear() {
    //     const secreto = "abc";
    // }
    // crear();
    // console.log(secreto); // undefined X Error.
}

{ // 3.3
    const nombre = "global";
    function saludar() {
        const nombre = "local";
        console.log(nombre);
    }
    saludar(); // local V
    console.log(nombre); // global V
}

{ // 3.4
    let jugadores = 0;
    function entrar() {
        jugadores++;
    }
    entrar();
    entrar();
    console.log(jugadores); // 0 x 2. Pensé que sería 2, pero por la pregunta fallé. 
    // Es una mala idea porque la función toca una variable de fuera, 
    // lo suyo sería que se declarase dentro una variable propia para no cambiar el contenido de la otra.
}

{ // 3.5
    function revisar(descargas) {
        if (descargas > 1000) {
            const etiqueta = "popular";
        }
        return etiqueta; // al estar declarado en un if no devuelve nada realmente.
    }
    // console.log(revisar(5000)); // Error V
    // se soluciona declarando la variable dentro de function pero fuera del if.
}