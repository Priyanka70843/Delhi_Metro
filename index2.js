const metroStations = [
    "Rithla",
    "Rohini west",
    "Netaji subash place",
    "Keshav Puran",
    "Shastri Nagar",
    "Kashmere Gate",
    "Chandni chowk",
    "new dehli",
    "Rajiv chowk",
    "patel chowk",
    "central secratariat",
    "udyog bhawan",
    "lok kalyan marg",
    "aiims",
    "green park",
    "Hauz khas",
    "malviya nagar",
    "saket",
    "qutub minar",
    "chatrapur",
    "sultanpur",
    "ghitroni",
    "arjan garh",
    "guru droncharaya",
    "sikanderpur",
    "mg road",
    "iffco chowk",
    "huda city centre"
];

const SourceSelect = document.getElementById("source");
const DestinationSelect = document.getElementById("destination");

metroStations.forEach(station => {
    SourceSelect.innerHTML += `
        <option value="${station}">
            ${station}
        </option>`;

    DestinationSelect.innerHTML += `
        <option value="${station}">
            ${station}
        </option>`;
});

function findroute() {

    let Source = SourceSelect.value;
    let Destination = DestinationSelect.value;

    if (Source === "" || Destination === "") {
        alert("Please select both stations");
        return;
    }

    if (Source === Destination) {
        alert("Source & Destination can't be same");
        return;
    }

    let sourceindex = metroStations.indexOf(Source);
    let destinationindex = metroStations.indexOf(Destination);

    // Added check
    if (sourceindex === -1 || destinationindex === -1) {
        alert("Station not found");
        return;
    }

    let route = [];

    if (sourceindex < destinationindex) {
        for (let i = sourceindex; i <= destinationindex; i++) {
            route.push(metroStations[i]);
        }
    } else {
        for (let i = sourceindex; i >= destinationindex; i--) {
            route.push(metroStations[i]);
        }
    }

    let totalStations = route.length - 1;

    let fare;

    if (totalStations <= 5) {
        fare = 20;
    } else if (totalStations <= 10) {
        fare = 30;
    } else if (totalStations <= 15) {
        fare = 40;
    } else {
        fare = 50;
    }

    let traveltime = totalStations * 2;

    displayResult(route, totalStations, fare, traveltime);
}

function displayResult(route, stations, fare, time) {

    let html = `
    <div class="result-box">
        <h1>Journey Information</h1>

        <div class="info">
            <b>Estimated Fare :</b> Rs ${fare}
        </div>

        <div class="info">
            <b>Travel Time :</b> ${time} Minutes
        </div>

        <div class="info">
            <b>Total Stations :</b> ${stations}
        </div>

        <div class="route">
            <h3>Route Details</h3>
    `;

    route.forEach((station, index) => {
        html += `
        <div class="stations">
            ${station}
        </div>
        `;

        if (index !== route.length - 1) {
            html += `
            <div class="arrow">
                ⬇️
            </div>
            `;
        }
    });

    html += `
        </div>
    </div>`;

    document.getElementById("output").innerHTML = html;
}