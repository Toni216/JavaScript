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
const descargasActivos = mods => 
    mods.filter(m => m.activo === true)
    .reduce((acc, el) => acc + el.descargas , 0);


console.log(descargasActivos(mods))

// 4.5
const masDescargado = mods => {
    if (mods.length === 0) {
        return null
    }

    return mods.reduce((max, m) => (m.descargas > max.descargas ? m : max))
}

console.log(masDescargado(mods));   // { id: 3, nombre: "Sodium", ... }
console.log(masDescargado([]));     // null

// 4.6
const conEtiqueta = mods => mods.map(m => ({...m, popular: m.descargas >= 10000 }))
console.log(conEtiqueta)

console.log(conEtiqueta(mods).map(m => m.popular));   // [true, false, true, false, true, false]
console.log("popular" in mods[0]);                     // false

// 4.7
const listaHtml = lista => {
  const items = lista
    .filter(m => m.activo && m.version === "1.20.1")
    .map(m => `<li>${m.nombre} (${m.descargas})</li>`)
    .join("");
  return `<ul>${items}</ul>`;
};

console.log(listaHtml(mods));
// <ul><li>PrefixTag (12500)</li><li>Sodium (45000)</li></ul>