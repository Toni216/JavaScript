{ // 4.1
    /**
     * Predecir
     */
    function contar() {
        return arguments.length;
    }
    console.log(contar(1, 2, 3), contar()); // 3 0
}

{ // 4.2
    /**
     * Escribe sumarTodo con parámetro rest y reduce, sin usar arguments.
     */
    const sumarTodo = (...numeros) => numeros.reduce((acc, el) => acc + el, 0);

    console.log(sumarTodo(1, 2, 3)); // 6
    console.log(sumarTodo(10)); // 10
    console.log(sumarTodo()); // 0
}

{ // 4.3
    /**
     * Predecir
     */
    // const contarFlecha = () => arguments.length;
    // console.log(contarFlecha(1, 2)); // error V
}

{ // 4.4
    /**
     * Escribe logMods(titulo, ...mods), que imprima una línea por cada mod.
     */
    const logMods = (titulo, ...mods) => {
        for (const mod of mods) {
            console.log(titulo, mod);
        }
    };

    logMods("Forge:", "Create", "Jade");
}

{ // 4.5
    /**
     * Con const lista = ["Sodium", "Iris"];,
     * llama a logMods para que imprima Fabric: Sodium y Fabric: Iris. 
     * ¿Qué diferencia hay entre los ... de la llamada y los de la definición?
     */
    const lista = ["Sodium", "Iris"];

    const logMods = (titulo, ...mods) => {
        for (const mod of mods) {
            console.log(titulo, mod);
        }
    };

    logMods("Fabric:", ...lista);

    // La diferencia es que ... simplemente mete todo lo que haya a partir de eso en un array nuevo.
    // ... en las llamadas mete todo dentro de un nuevo array. tipo const arrayNuevo = [ [], ...arrayAntiguo] 
    // y tiene todo el array antiguo y así cuando modificas el nuevo no tocas el antiguo.
}

