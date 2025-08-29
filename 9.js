const topologiaRed = {
  nodos: [
    { id: "A", tipo: "Router", ubicacion: "Planta 1" },
    { id: "B", tipo: "Switch", ubicacion: "Planta 1" },
    { id: "C", tipo: "Switch", ubicacion: "Planta 2" },
    { id: "D", tipo: "Switch", ubicacion: "Planta 3" },
    { id: "E", tipo: "Router", ubicacion: "Planta 3" }
  ],
  conexiones: [
    { origen: "A", destino: "B", ancho_banda: 1000 },
    { origen: "A", destino: "C", ancho_banda: 1000 },
    { origen: "B", destino: "C", ancho_banda: 100 },
    { origen: "B", destino: "D", ancho_banda: 100 },
    { origen: "C", destino: "D", ancho_banda: 100 },
    { origen: "C", destino: "E", ancho_banda: 1000 },
    { origen: "D", destino: "E", ancho_banda: 1000 }
  ]
};

const conexionesPorNodo = {};
topologiaRed.nodos.forEach(nodo => { conexionesPorNodo[nodo.id] = 0; });
topologiaRed.conexiones.forEach(c => {
  conexionesPorNodo[c.origen]++;
  conexionesPorNodo[c.destino]++;
});
const nodosOrdenados = Object.entries(conexionesPorNodo).sort((a, b) => b[1] - a[1]);
const sugerencias = nodosOrdenados
  .filter(([id, cant]) => cant > 2)
  .map(([id]) => `Nodo ${id} podría requerir más ancho de banda`);
console.log("Ejercicio 9 - Conexiones:", conexionesPorNodo);
console.log("Ejercicio 9 - Ordenados:", nodosOrdenados);
console.log("Ejercicio 9 - Sugerencias:", sugerencias);