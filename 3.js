const dispositivosRed = [
    { tipo: "Router", marca: "TP-Link", modelo: "Archer AX58", precio: 200 },
    { tipo: "Router", marca: "ASUS", modelo: "RT-AX88U", precio: 350 },
    { tipo: "Sistema Mesh", marca: "TP-Link", modelo: "Deco X20", precio: 250 },
    { tipo: "Sistema Mesh", marca: "ASUS", modelo: "ZenWiFi XT8", precio: 450 },
    { tipo: "Router", marca: "AVM", modelo: "Fritz!Box 7530 AX", precio: 220 }
];

const DispoitivosAsus = dispositivosRed.filter(d => d.marca === "TP-Link");

console.log(DispoitivosAsus);
