"use strict";

const DATA_URL = "./data/dispositifs.json";

document.addEventListener("DOMContentLoaded", () => {
  initialise().catch((error) => {
    console.error(error);
    document.getElementById("load-error").hidden = false;
  });
});

async function initialise() {
  const response = await fetch(DATA_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Chargement impossible : ${response.status}`);
  }

  const data = await response.json();
  validateData(data);
  renderKindLegend(data.kinds);
  renderNotes(data.notes);
  renderMatrix(data);
  renderAcronymLegend(data);
  selectSystem(data, data.systems.PCS ? "PCS" : firstSystemKey(data));
}

function validateData(data) {
  const required = ["levels", "systems", "matrix", "kinds"];
  for (const key of required) {
    if (!data[key]) {
      throw new Error(`Propriété obligatoire absente : ${key}`);
    }
  }

  for (const [key, system] of Object.entries(data.systems)) {
    if (!data.kinds[system.kind]) {
      throw new Error(`Catégorie inconnue pour ${key} : ${system.kind}`);
    }
  }

  for (const row of data.matrix) {
    if (!Array.isArray(row.cells) || row.cells.length !== data.levels.length) {
      throw new Error(`Nombre de niveaux incorrect pour la ressource : ${row.resource}`);
    }

    for (const key of row.cells.flat()) {
      if (!data.systems[key]) {
        throw new Error(`Dispositif référencé mais non défini : ${key}`);
      }
    }
  }
}

function renderKindLegend(kinds) {
  const legend = document.getElementById("kind-legend");
  legend.replaceChildren(
    ...Object.entries(kinds).map(([key, kind]) => {
      const item = document.createElement("span");
      item.className = "kind-legend-item";
      item.append(createMarker(key, kind.symbol));
      item.append(document.createTextNode(kind.label));
      return item;
    })
  );
}

function renderNotes(notes = []) {
  const container = document.getElementById("data-notes");
  container.replaceChildren(
    ...notes.map((note) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = note;
      return paragraph;
    })
  );
}

function renderMatrix(data) {
  const head = document.getElementById("matrix-head");
  const body = document.getElementById("matrix-body");

  const headerRow = document.createElement("tr");
  headerRow.append(createHeaderCell("Ressource"));
  for (const level of data.levels) {
    headerRow.append(createHeaderCell(level));
  }
  head.replaceChildren(headerRow);

  const rows = data.matrix.map((row) => {
    const tr = document.createElement("tr");
    const resource = document.createElement("th");
    resource.scope = "row";
    resource.textContent = row.resource;
    tr.append(resource);

    for (const cell of row.cells) {
      const td = document.createElement("td");
      const stack = document.createElement("div");
      stack.className = "system-stack";

      for (const key of cell) {
        const system = data.systems[key];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "system-button";
        button.dataset.key = key;
        button.setAttribute("aria-pressed", "false");
        button.setAttribute(
          "aria-label",
          `${key} — ${system.full}. ${system.role}`
        );
        button.append(createMarker(system.kind, data.kinds[system.kind].symbol));
        button.append(document.createTextNode(key));
        button.addEventListener("click", () => selectSystem(data, key));
        stack.append(button);
      }

      td.append(stack);
      tr.append(td);
    }

    return tr;
  });

  body.replaceChildren(...rows);
}

function renderAcronymLegend(data) {
  const legend = document.getElementById("acronym-legend");
  const usedKeys = Array.from(
    new Set(data.matrix.flatMap((row) => row.cells.flat()))
  ).sort((a, b) => a.localeCompare(b, "fr"));

  legend.replaceChildren(
    ...usedKeys.map((key) => {
      const system = data.systems[key];
      const item = document.createElement("div");
      item.className = "acronym-item";
      item.append(createMarker(system.kind, data.kinds[system.kind].symbol));

      const strong = document.createElement("strong");
      strong.textContent = key;
      item.append(strong);
      item.append(document.createTextNode(` — ${system.full}`));
      return item;
    })
  );
}

function selectSystem(data, key) {
  const system = data.systems[key];
  if (!system) {
    return;
  }

  for (const button of document.querySelectorAll(".system-button")) {
    button.setAttribute(
      "aria-pressed",
      button.dataset.key === key ? "true" : "false"
    );
  }

  const kind = data.kinds[system.kind];
  const selectedMark = document.getElementById("selected-mark");
  selectedMark.className = `kind-mark kind-${system.kind}`;
  selectedMark.textContent = kind.symbol;
  document.getElementById("selected-key").textContent = key;
  document.getElementById("selected-full").textContent = system.full;
  document.getElementById("selected-kind").textContent = kind.label;
  document.getElementById("selected-role").textContent = system.role;
}

function createHeaderCell(text) {
  const th = document.createElement("th");
  th.scope = "col";
  th.textContent = text;
  return th;
}

function createMarker(kind, symbol) {
  const marker = document.createElement("span");
  marker.className = `kind-mark kind-${kind}`;
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = symbol;
  return marker;
}

function firstSystemKey(data) {
  return data.matrix[0].cells[0][0];
}
