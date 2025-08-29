const traficoRed = {
  "08:00": 1250, "09:00": 1870, "10:00": 2100,
  "11:00": 1950, "12:00": 1600, "13:00": 1300,
  "14:00": 1700, "15:00": 2200, "16:00": 1800,
  "17:00": 1500
};
const total = Object.values(traficoRed).reduce((a, b) => a + b, 0);
const horaMax = Object.entries(traficoRed).reduce((max, actual) =>
  actual[1] > max[1] ? actual : max
);
console.log("Ejercicio 6 - Total:", total);
console.log("Ejercicio 6 - Hora mayor tráfico:", horaMax[0]);