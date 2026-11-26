{ // 7.1
    /**
     * Junta los dos arrays en todos con concat y comprueba que forge no cambia.
     */
    const forge = ["Create", "Jade"];
    const fabric = ["Sodium", "Iris"];
    const todos = forge.concat(fabric);

    console.log(todos);
    console.log(forge);
}

{ // 7.2
    /**
     * Con const v = ["1.16.5", "1.18.2", "1.19.2", "1.20.1", "1.21"];, saca con slice
     */
    let v = ["1.16.5", "1.18.2", "1.19.2", "1.20.1", "1.21"];

    // a
    const a = v.slice(1,4);
    console.log(a);

    // b
    const b = v.slice(2);
    console.log(b);

    // c
    const c = v.slice();
    console.log(c)

    // 7.3
    /**
     * Predecir
     */
    console.log(v.slice(1, 1)); // nada (?) X []

    // 7.4
    /**
     * Saca las dos últimas versiones de v sin contar a mano cuántos elementos hay.
     */
    // const largo = v.length;
    // for (let i = largo; i < (largo - 2); i--) {
    //     const e = v.slice(i, (largo+1))
    // }
    const finales = v.slice(-2);
    console.log(finales)
}

