{ // 5.1
    /** 
     * Escribe crearMod(nombre, loader, version) 
     * con loader por defecto "forge" y 
     * version por defecto "1.20.1". Devuelve un string.
     */
    function crearMod(nombre, loader = "forge", version = "1.20.1") {
        return `${nombre} (${loader} ${version})`;
    }
    console.log(crearMod("Create"));
    console.log(crearMod("Sodium", "fabric"));
    console.log(crearMod("Iris", "fabric", "1.21"));
}

{ // 5.2
    /**
     * Con la función del 5.1, predecir:
     */
    function crearMod(nombre, loader = "forge", version = "1.20.1") {
        return `${nombre} (${loader} ${version})`;
    }
    console.log(crearMod("Jade", undefined, "1.21")); // Jade (forge 1.21) V
    console.log(crearMod("Jade", null, "1.21")); // Jade (null 1.21) V
}

{ // 5.3
    /**
     * Predecir
     */
    function total(precio, conIva = precio * 1.21) {
        return conIva;
    }
    console.log(total(100)); // 121 V
    console.log(total(100, 150)); // 150 V
}