{ // 13.1
    /**
     * Convierte [1, 2, 3] en [10, 20, 30].
     */
    console.log([1, 2, 3].map(n => n * 10))
}

{ // 13.2
    /**
     * Pasa ["create", "jade"] a mayúsculas.
     */
    console.log(["create", "jade"].map(n => n.toUpperCase()))
}

{ // 13.3
    /**
     * Con los mods de la sección 11, saca solo los nombres.
     */
    const mods = [
        { nombre: "Create", activo: true,  version: "1.20.1" },
        { nombre: "Jade",   activo: false, version: "1.20.1" },
        { nombre: "Sodium", activo: true,  version: "1.21" },
    ];
    console.log(mods.map(m => m.nombre))
}

{ // 13.4
    /**
     * Convierte ["1.20.1", "1.21"] en ["MC 1.20.1", "MC 1.21"] con un template literal.
     */
    console.log(["1.20.1", "1.21"].map(v => `MC ${v}`))
}

{ // 13.5
    /**
     * Con los mods de la sección 11, crea un array nuevo donde cada mod tenga además estado: 
     * "ON" u estado: "OFF", sin mutar los originales.
     */
    const mods = [
        { nombre: "Create", activo: true,  version: "1.20.1" },
        { nombre: "Jade",   activo: false, version: "1.20.1" },
        { nombre: "Sodium", activo: true,  version: "1.21" },
    ];

    const conEstado = mods.map(m => ({ ...m, estado: m.activo ? "ON" : "OFF" }))
    console.log(conEstado);
}