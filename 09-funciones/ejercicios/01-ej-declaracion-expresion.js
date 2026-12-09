{ // 1.1
    /**
     * Clasifica cada una: 
     * ¿declaración, expresión anónima, expresión con nombre o función flecha?
     */
    function a() {} // declaración
    const b = function () {}; // expresión anónima
    const c = function nombre() {}; // expresión con nombre
    const d = () => {}; // función con flecha
}

{// 1.2
    /**
     * Predecir
     */
    const saludar = function hola() {
        return "hola";
    };
    console.log(saludar()); // hola V
    // console.log(hola()); // error V
}

{ // 1.3
    /**
     * Reescribe esta declaración de dos formas: 
     * como expresión anónima y como función flecha en una línea.
     */
    {   function descargasDe(mod) {
            return mod.descargas;
        }
    }
    {   const descargasDe = function (mod) {
            return mod.descargas;
        };
    }
    {
        const descargasDe = mod => mod.descargas;
    }
}