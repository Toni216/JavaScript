const mods = [
  { nombre: "Create", activo: true,  version: "1.20.1" },
  { nombre: "Jade",   activo: false, version: "1.20.1" },
  { nombre: "Sodium", activo: true,  version: "1.21" },
];

{ // 11.1
    /**
     * ¿Hay algún mod inactivo?
     */
    console.log("¿Hay algún mod inactivo?",mods.some(m => !m.activo));
}

{ //11.2
    /**
     * ¿Están todos en la versión "1.20.1"?
     */
    console.log("¿Están todos en la versión \"1.20.1\"?", mods.every(m => m.version === "1.20.1"))
}

{ // 11.3
    /**
     * ¿Tienen todos un nombre que no sea un string vacío?
     */
    console.log(mods.every(m => m.nombre !== true))
}

{ // 11.4
    /**
     * Predecir
     */
    console.log([].every(x => false)); // undefined X
    console.log([].some(x => true)); // undefined X
    // Entiendo
}

{ // 11.5
    /**
     * Predecir
     */
    const resultado = [3, 8, 1, 9].some(n => {
        console.log(n); // 3 8
        return n > 5; // false true 
    });
    console.log(resultado); // true, se ejecuta 2 veces, en cuanto uno cumple la condición se para.
}