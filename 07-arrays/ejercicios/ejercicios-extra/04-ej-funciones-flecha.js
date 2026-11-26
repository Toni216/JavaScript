{ // 4.1
    /**
     * Pásala a flecha corta (una línea):
     */
    // function triple(n) { return n * 3; }
    const triple = n => n * 3;
    console.log(triple(3))
}

{ // 4.2
    /**
     * Pasala a flecha corta:
     */
    // function saludo() { return "Bienvenido a CipolloLand"; }
    const saludo = () => "Bienvenido a CipolloLand";
    console.log(saludo());
}

{ // 4.3
    /** 
     * Pásala a flecha corta
     */
    // function esMayor(a, b) { return a > b; }
    const esMayor = (a, b) => a > b;
    console.log(esMayor(17, 9));
}

{ // 4.4
    /**
     * Predecir
     */
    const f = n => { return n + 1; }; // undefined
    const g = n => { n + 1 }; // 2
    console.log(f(1), g(1)); // literalmente al revés xd
    // gracias a la explicación lo sé, yo pensaba que si estaba en la misma línea no hacía falta return  
}

{ // 4.5
    /**
     * Escribe en una línea crearJugador(nombre), que devuelva { nombre: nombre, nivel: 1 }
     */
    const crearJugador = nombre => {
        return {
            nombre,
            nivel: 1
        }
    }
    console.log(crearJugador("Toni"))
}