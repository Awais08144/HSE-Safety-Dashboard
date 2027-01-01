
// HSE Safety Management System
// Incident Reporting Module

const incidentForm = document.getElementById("incidentForm");

const incidentTable = document.getElementById("incidentTable");

const totalIncidents = document.getElementById("totalIncidents");

// Load previously saved learning records
let incidents = JSON.parse(
    localStorage.getItem("hseIncidents") || "[]"
);

// Display incidents on the dashboard
function displayIncidents() {

    incidentTable.innerHTML = "";

    incidents.forEach(function(incident) {

        const row = document.createElement("tr");

        [
            incident.date,
            incident.location,
            incident.type,
            incident.severity,
            incident.description
        ].forEach(function(value) {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        incidentTable.appendChild(row);

    });

    totalIncidents.textContent = incidents.length;
}

// Handle incident form submission
incidentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const incident = {

        date: document.getElementById("incidentDate").value,

        location: document.getElementById("incidentLocation").value,

        type: document.getElementById("incidentType").value,

        severity: document.getElementById("incidentSeverity").value,

        description: document.getElementById("incidentDescription").value

    };

    incidents.push(incident);

    localStorage.setItem(
        "hseIncidents",
        JSON.stringify(incidents)
    );

    displayIncidents();

    incidentForm.reset();

    alert("Incident submitted successfully!");

});

// Display existing records when the page opens
displayIncidents();
