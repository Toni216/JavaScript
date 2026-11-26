{ // 12.1
    /**
     * De [4, -2, 0, 15, -8, 7], quédate con los positivos (mayores que 0).
     */
    const mayores = [4, -2, 0, 15, -8, 7].filter(n => n > 0);
    console.log(mayores);
}

{ // 12.2
    /**
     * Con los mods de la sección 11, quédate con los activos.
     */
    const mods = [
        { nombre: "Create", activo: true,  version: "1.20.1" },
        { nombre: "Jade",   activo: false, version: "1.20.1" },
        { nombre: "Sodium", activo: true,  version: "1.21" },
    ];

    console.log(mods.filter(m => m.activo));
}

{ // 12.3
    /**
     * De ["Create", "Jade", "Iris", "Sodium", "QSL"], 
     * quédate con los nombres de 4 letras o menos.
     */
    console.log(["Create", "Jade", "Iris", "Sodium", "QSL"].filter(letras => letras.length < 5))
}

{ // 12.4
    /**
     * Del mismo array, quita "Jade" sin mutar el original.
     */
    console.log(["Create", "Jade", "Iris", "Sodium", "QSL"].filter(n => n !== "Jade"))
}

{
    /**
     * Predecir
     */
    console.log([4, -2, 0].filter(n => n > 100)); // [] V
}