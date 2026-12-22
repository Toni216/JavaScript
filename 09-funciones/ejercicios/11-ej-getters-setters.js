"use strict";

{ // 11.1
    /**
     * Añade al objeto un getter etiqueta que devuelva "Create@1.20.1".
     */
    const mod = { 
        nombre: "Create", 
        version: "1.20.1",
        get etiqueta() {
            return `${this.nombre}@${this.version}`;
        }
    };
    // console.log(mod.etiqueta) > "Create@1.20.1"

    console.log(mod.etiqueta);
}

{ // 11.2
    /**
     * Añade un setter etiqueta que, al hacer 
     * mod.etiqueta = "Sodium@1.21", cambie nombre a "Sodium" y version a "1.21".
     */
    const mod = { 
        nombre: "Create", 
        version: "1.20.1",
        get etiqueta() {
            return `${this.nombre}@${this.version}`;
        },
        set etiqueta(valor) {
            const [nombre, version] = valor.split('@');
            this.nombre = nombre;
            this.version = version;
        }
    };
    mod.etiqueta = "Sodium@1.21";
    console.log(mod.etiqueta);
}

{ // 11.3
    /**
     * Predecir
     */
    const mod = { 
        nombre: "Create", 
        version: "1.20.1",
        get etiqueta() {
            return `${this.nombre}@${this.version}`;
        },
        set etiqueta(valor) {
            const [nombre, version] = valor.split('@');
            this.nombre = nombre;
            this.version = version;
        }
    };
    mod.etiqueta = "Sodium@1.21";
    console.log(mod.etiqueta);

    console.log(typeof mod.etiqueta); // object X string
    console.log(mod.etiqueta()); // undefined X error   
}

{ // 11.4
    /**
     * En tus apuntes, el getter usa usuario.nombre en vez de this.nombre. ¿Por qué es mejor this?
     * 
     * Porque usuario.nombre siempre dará lo mismo incluso si es un usuario distinto, this elegirá el nombre del usuario donde está.
     */
}