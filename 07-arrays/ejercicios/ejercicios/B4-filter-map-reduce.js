const mods = [
  { id: 1, nombre: "PrefixTag", loader: "forge",  version: "1.20.1", descargas: 12500, activo: true },
  { id: 2, nombre: "DGTF",      loader: "forge",  version: "1.20.1", descargas: 3400,  activo: false },
  { id: 3, nombre: "Sodium",    loader: "fabric", version: "1.20.1", descargas: 45000, activo: true },
  { id: 4, nombre: "Iris",      loader: "fabric", version: "1.19.2", descargas: 870,   activo: true },
  { id: 5, nombre: "Create",    loader: "forge",  version: "1.19.2", descargas: 30000, activo: true },
  { id: 6, nombre: "QSL",       loader: "quilt",  version: "1.20.1", descargas: 9800,  activo: false },
];

// 4.1 
const nombresActivos = mods => {
    return mods
    .filter(m => m.activo === true)
    .map(m => m.nombre);
}

console.log(nombresActivos(mods))

// 4.2
const modsDeLoader = (mods, loader) => {
    return mods.filter(m =>
        m.loader === loader
    )
}

console.log(modsDeLoader(mods, "fabric"));
console.log(modsDeLoader(mods, "neoforge"));

// 4.3
const totalDescargas = mods => {
    const suma = mods.map((mod) => mod.descargas)
    .reduce((acc, el) => {
        return acc + el;
    }, 0) // cambié el 0 por [] y sale un numero enorme
    return suma; 
}

console.log(totalDescargas(mods));
console.log(totalDescargas([]));

// 4.4
const descargasActivos = mods => {
    const suma = mods.filter(m => m.activo === true)
    .map((mod) => mod.descargas)
    .reduce((acc, el) => {
        return acc + el;
    }, 0)
    return suma; 
}

console.log(descargasActivos(mods))

// 4.5
const masDescargado = mods => {
    if (!Array.isArray(mods) || mods.length <= 0) {
        return null
    }

    const max = mods.map((mod) => ({
        nombre: mod.nombre, descargas: mod.descargas 
    }))
    .reduce((max, actual) => max.descargas > actual.descargas ? max : actual);
    return max.nombre;
}

// 4.6
const conEtiqueta = mods.map(m => ({...m, popular: m.descargas >= 10000 ? true : false}))
console.log(conEtiqueta)

// 4.7
const lista = mods.map(m => `<li>${m.nombre} (${m.descargas})`);
const html = lista.map(l => `<ul>${l}</ul>`)
console.log(html)