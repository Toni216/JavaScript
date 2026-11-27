


{ //5.1
    const mods = [
        { id: 1, nombre: "PrefixTag", activo: true },
        { id: 2, nombre: "DGTF",      activo: false },
        { id: 3, nombre: "Sodium",    activo: true },
    ];
    const agregarMod = (lista, nuevo) => [...lista, nuevo]

    const resultado = agregarMod(mods, { id: 4, nombre: "Iris", activo: true });
    console.log(resultado.length);   // 4
    console.log(resultado[3].nombre); // "Iris"
    console.log(mods.length);        // 3  ← el original sigue igual
}

{ // 5.2
    const mods = [
        { id: 1, nombre: "PrefixTag", activo: true },
        { id: 2, nombre: "DGTF",      activo: false },
        { id: 3, nombre: "Sodium",    activo: true },
    ];

    const quitarMod = (lista, id) => lista.filter(i => i.id !== id);

    console.log(quitarMod(mods, 2).map(m => m.nombre));   // ["PrefixTag", "Sodium"]
    console.log(quitarMod(mods, 99).length);             // 3
    console.log(mods.length);                            // 3  ← el original sigue igual
}

{ // 5.3
    const mods = [
        { id: 1, nombre: "PrefixTag", activo: true },
        { id: 2, nombre: "DGTF",      activo: false },
        { id: 3, nombre: "Sodium",    activo: true },
    ];

    const activarMod = (lista, id) => lista.map(a => (a.id === id ? {...a, activo: true } : a));

    const resultado = activarMod(mods, 2);
    console.log(resultado[1].activo);       // true
    console.log(mods[1].activo);            // false  ← el original sigue igual
    console.log(resultado[0] === mods[0]);  // true   (ver explicación)
}

{ // 5.4
    const insertarEn = (lista, indice, elemento) => [
        ...lista.slice(0, indice),
        elemento,
        ...lista.slice(indice)
    ]

    const letras = ["a", "c"];
    console.log(insertarEn(letras, 1, "b"));   // ["a", "b", "c"]
    console.log(insertarEn(letras, 0, "z"));   // ["z", "a", "c"]
    console.log(letras);                       // ["a", "c"]  ← el original sigue igual
}

{ // 5.5
    const ordenadoPorNombre = (nombres) => [...nombres].sort();

    const nombres = ["Sodium", "Create", "Iris"];
    console.log(ordenadoPorNombre(nombres));   // ["Create", "Iris", "Sodium"]
    console.log(nombres);                      // ["Sodium", "Create", "Iris"]  ← sigue igual
}