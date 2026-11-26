{ // 6.1
    /**
     * Predecir
     */
    let a = [1, 2];
    let b = a;
    a = [];
    console.log(a, b); // [] [] X [] [1, 2] gracias a la explicacion lo entendí.
}

{ // 6.2
    /**
     * Predecir
     */
    const a = [1, 2];
    const b = a;
    a.length = 0;
    console.log(a, b); // [] [] V
}

{ // 6.3
    /**
     * Predecir
     */
    const a = [1, 2, 3];
    const b = a;
    a.splice(0, a.length);
    console.log(a, b); // [] []
}

{ // 6.4
    /**
     * De las tres formas (<empty list>, length = 0 y splice), 
     * ¿cuál no funciona si el array está declarado con const? ¿Por qué?
     * 
     * El primero (<empty list>), porque no se le podría asignar el array vacío.
     */
}