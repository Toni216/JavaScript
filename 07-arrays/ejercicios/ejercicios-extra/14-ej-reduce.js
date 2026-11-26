{ // 14.1
    /**
     * Suma
     */
    console.log([5, 10, 15].reduce((n, s) => n + s, 0)) // yo no puse el 0 de primeras
}

{ // 14.2
    /**
     * Multiplica
     */
    console.log([2, 3, 4].reduce((n, m) => n * m, 1))
    // El valor inicial no puede ser 0, porq todo numero multiplicado por 0, es 0.
}

{ // 14.3
    /**
     * Saca el máximo de [8, 42, 3, 17] con reduce.
     */
    console.log([8, 42, 3, 17].reduce((mayor, menor) => mayor > menor ? mayor : menor));
}

{ // 14.4
    /**
     * Suma la cantidad total de letras de ["Create", "Jade"].
     */
    console.log(["Create", "Jade"].reduce((n, s) => n.length + s. length))
}

{ // 14.5
    /**
     * Con los mods de la sección 11, crea un objeto { Create: "1.20.1", Jade: "1.20.1", Sodium: "1.21" }.
     */
    const mods = [
        { nombre: "Create", activo: true,  version: "1.20.1" },
        { nombre: "Jade",   activo: false, version: "1.20.1" },
        { nombre: "Sodium", activo: true,  version: "1.21" },
    ];
    const versionPorMod = mods.reduce((arr, m) => ({ ...arr, [m.nombre]: m.version }), {})
    console.log(versionPorMod)
}