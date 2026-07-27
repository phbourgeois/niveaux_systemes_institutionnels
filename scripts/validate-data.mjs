import fs from "node:fs";

const path = new URL("../data/dispositifs.json", import.meta.url);
const data = JSON.parse(fs.readFileSync(path, "utf8"));
const errors = [];
const warnings = [];

for (const key of ["version", "asOf", "levels", "kinds", "systems", "matrix"]) {
  if (!(key in data)) {
    errors.push(`Propriété absente : ${key}`);
  }
}

const kindKeys = new Set(Object.keys(data.kinds ?? {}));
const systemKeys = new Set(Object.keys(data.systems ?? {}));
const usedKeys = new Set();

for (const [key, system] of Object.entries(data.systems ?? {})) {
  if (!system.full || !system.role || !system.kind) {
    errors.push(`Définition incomplète : ${key}`);
  }
  if (!kindKeys.has(system.kind)) {
    errors.push(`Catégorie inconnue pour ${key} : ${system.kind}`);
  }
}

for (const row of data.matrix ?? []) {
  if (!row.resource) {
    errors.push("Une ressource n’a pas de nom.");
  }
  if (!Array.isArray(row.cells) || row.cells.length !== data.levels.length) {
    errors.push(`Nombre de cellules incorrect pour : ${row.resource}`);
    continue;
  }
  for (const key of row.cells.flat()) {
    usedKeys.add(key);
    if (!systemKeys.has(key)) {
      errors.push(`Dispositif utilisé mais non défini : ${key}`);
    }
  }
}

for (const key of systemKeys) {
  if (!usedKeys.has(key)) {
    warnings.push(`Dispositif défini mais non utilisé : ${key}`);
  }
}

if (warnings.length) {
  console.warn(warnings.join("\n"));
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `Données valides : ${data.matrix.length} ressources, ` +
  `${data.levels.length} niveaux, ${usedKeys.size} dispositifs utilisés.`
);
