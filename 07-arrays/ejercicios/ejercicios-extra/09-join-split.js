{ // 9.1
    /**
     * Convierte ["Create", "Sodium", "Iris"] en "Create, Sodium, Iris"
     */
    const array = ["Create", "Sodium", "Iris"];

    const mensaje = array.join(', ')
    console.log(mensaje);
}

{ // 9.2
    /**
     * Convierte "1.20.1" en ["1", "20", "1"].
     */
    const array = "1.20.1";
    const separado = array.split(".");

    console.log(separado);
}

{ // 9.3
    /**
     * Predecir
     */
    console.log(["a", "b"].join()); // no hace nada (?) V Daba por hecho que pasaría eso.
    console.log(["a", "b"].join("")); // ab V
}

{ // 9.4
    /**
     * Convierte "PrefixTag DGTF Sodium" en "PrefixTag-DGTF-Sodium" encadenando split y join.
     */
    const mods = "PrefixTag DGTF Sodium";
    const convertir = mods.split(" ").join("-");
    console.log(convertir)
}

{ // 9.5
    /**
     * Predecir
     */
    console.log("abc".split("")); // abc, no cambia nada X ['a', 'b', 'c'] Comprendo.
}