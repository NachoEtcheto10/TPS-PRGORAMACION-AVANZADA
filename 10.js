const conexionesPorNodo2 = {};
topologiaRed.nodos.forEach(nodo => { conexionesPorNodo2[nodo.id] = 0; });
topologiaRed.conexiones.forEach(c => {
  conexionesPorNodo2[c.origen]++;
  conexionesPorNodo2[c.destino]++;
});
const nodosOrdenados2 = Object.entries(conexionesPorNodo2).sort((a, b) => b[1] - a[1]);
const sugerencias2 = nodosOrdenados2
  .filter(([id, cant]) => cant > 2)
  .map(([id]) => `Nodo ${id} tiene muchas conexiones, optimizar.`);
console.log("Ejercicio 10 - Conexiones:", conexionesPorNodo2);
console.log("Ejercicio 10 - Nodos ordenados:", nodosOrdenados2);
console.log("Ejercicio 10 - Sugerencias:", sugerencias2);