const fs = require("fs");
const { performance } = require("perf_hooks");

const start = performance.now();

const text = fs.readFileSync("../data/estudiantes.csv", "utf8");

const lines = text.trim().split("\n");
lines.shift();

let aprobados = 0;
let reprobados = 0;

const resultados = [];

for (const line of lines) {
  const [nombre, n1, n2, n3] = line.split(",");

  const nota1 = parseFloat(n1);
  const nota2 = parseFloat(n2);
  const nota3 = parseFloat(n3);

  const promedio = (nota1 + nota2 + nota3) / 3;
  const promedioRedondeado = Number(promedio.toFixed(2));

  const estado = promedioRedondeado >= 7 ? "Aprobado" : "Reprobado";

  if (estado === "Aprobado") {
    aprobados++;
  } else {
    reprobados++;
  }

  resultados.push({
    nombre,
    nota1,
    nota2,
    nota3,
    promedio: promedioRedondeado,
    estado
  });
}

const end = performance.now();

const output = {
  runtime: "node",
  tiempoMs: Number((end - start).toFixed(2)),
  totalEstudiantes: resultados.length,
  aprobados,
  reprobados,
  resultados
};

fs.writeFileSync(
  "../output/resultado-node.json",
  JSON.stringify(output, null, 2)
);

console.log("Tiempo:", output.tiempoMs, "ms");
console.log("Total estudiantes:", output.totalEstudiantes);
console.log("Aprobados:", aprobados);
console.log("Reprobados:", reprobados);