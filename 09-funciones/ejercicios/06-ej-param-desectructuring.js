{ // 6.1
    /**
     * Reescribe la función para que desestructure nombre y version 
     * directamente en los paréntesis, y use un template literal.
     */
    function info({ nombre, version }) {
        return `${nombre} v${version}`;
    }
    console.log(info({ nombre: "Create", version: "0.5.1" }));
// info({ nombre: "Create", version: "0.5.1" }) → "Create v0.5.1"
}

{ // 6.2
    /**
     * Modifica info para que, si el mod no trae version, ponga "?".
     * info({ nombre: "Jade" }) → "Jade v?"
     */
    function info({ nombre, version = "?"}) {
        return `${nombre} v${version}`;
    }
    console.log(info({ nombre: "Jade"}))
}

{ // 6.3
    /**
     * Predecir
     */
    function resumen({ nombre, ...resto }) {
        return resto;
    }
    console.log(resumen({ nombre: "Sodium", loader: "fabric", descargas: 45000 })); // { loader: "fabric", descargas: 45000 } V
}

{ // 6.4
    /**
     * Escribe partesVersion(texto). 
     * Usa split, desestructuración de arrays (como en el setter de tus apuntes) 
     * y devuelve un objeto con números.
     */
    const partesVersion = texto => {
        const [mayor, menor, parche] = texto.split(".").map(Number);
        return { mayor, menor, parche };
    };
    console.log(partesVersion("1.20.1")); // { mayor: 1, menor: 20, parche: 1 }
}

{ // 6.5
 /**
  * Predecir. Después arréglalo para que info2() sin argumentos devuelva "sin nombre".
  */
    // function info2({ nombre }) {
    //     return nombre ?? "sin nombre";
    // }
    // console.log(info2()); // undefined X Error

    function info2({ nombre = "sin nombre"} = {}) {
        return `${nombre}`;
    }
    console.log(info2()); // undefined X Error
    console.log(info2({}));
    console.log(info2({ nombre: "Jade" }));
}