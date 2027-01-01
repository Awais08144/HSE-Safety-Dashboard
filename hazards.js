
// HSE Safety Management System
// Hazard Identification Module

const hazardForm = document.getElementById("hazardForm");
const hazardTable = document.getElementById("hazardTable");
const openHazardsCount = document.getElementById("openHazardsCount");

// Load previously saved learning records
let hazards = JSON.parse(
    localStorage.getItem("hseHazards") || "[]"
);

// Display hazard records
function displayHazards() {

    hazardTable.innerHTML = "";

    hazards.forEach(function(hazard) {

        const row = document.createElement("tr");

        const values = [
            hazard.id,
            hazard.date,
            hazard.location,
            hazard.category,
            hazard.risk,
            hazard.action,
            hazard.responsible,
            hazard.status
        ];

        values.forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        hazardTable.appendChild(row);

    });

    const openCount = hazards.filter(function(hazard) {
        return hazard.status !== "Closed";
    }).length;

    openHazardsCount.textContent = openCount;
}

// Submit a new hazard
hazardForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const hazard = {

        id: "HAZ-" + Date.now(),

        date: document.getElementById("hazardDate").value,

        location: document.getElementById("hazardLocation").value,

        category: document.getElementById("hazardCategory").value,

        description: document.getElementById("hazardDescription").value,

        risk: document.getElementById("hazardRisk").value,

        action: document.getElementById("hazardAction").value,

        responsible: document.getElementById("hazardResponsible").value,

        status: "Open"

    };

    hazards.push(hazard);

    localStorage.setItem(
        "hseHazards",
        JSON.stringify(hazards)
    );

    displayHazards();

    hazardForm.reset();

    alert("Hazard registered successfully!");

});

// Load existing records
displayHazards();
