const dispositivos2 = [
  { id: 1, nombre: "PC-Desarrollo", ip: "192.168.1.5", tipo: "Estación" },
  { id: 2, nombre: "PC-Marketing", ip: "192.168.1.7", tipo: "Estación" },
  { id: 3, nombre: "Servidor-Web", ip: "192.168.1.10", tipo: "Servidor" },
  { id: 4, nombre: "Servidor-BD", ip: "192.168.1.11", tipo: "Servidor" }
];
const conexionesActivas = [
  { origen: "192.168.1.5", destino: "192.168.1.10", protocolo: "HTTP", bytes: 8500 },
  { origen: "192.168.1.7", destino: "192.168.1.11", protocolo: "MySQL", bytes: 12000 },
  { origen: "192.168.1.5", destino: "192.168.1.11", protocolo: "MySQL", bytes: 9200 }
];
const informeActividad = conexionesActivas.map(conexion => {
  const origen = dispositivos2.find(d => d.ip === conexion.origen);
  const destino = dispositivos2.find(d => d.ip === conexion.destino);
  return {
    origen: origen?.nombre,
    destino: destino?.nombre,
    protocolo: conexion.protocolo,
    bytes: conexion.bytes
  };
});
console.log("Ejercicio 8:", informeActividad);