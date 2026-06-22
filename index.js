const metroStations=[
    "Rithal",
    "Rohini west",
    "Netaji subhash Palace",
    "Shashtri Nagar",
    "Kasheme Gate",
    "New delhi",
    "Rajiv Chowk",
    "patel chowk",
    "cantral secratarist",
    "lok kalyan marg",
    "AIMS",
    "green park",
    "malviya nagar",
    "saket",
    "qutub minar",
    "chatrapur",
    "sultanpur",
    "ghitroni",
    "arjan garh",
    "guru dronacharya",
    "sikanderpur",
    "mg road",
    "iffco chowk",
    "huda city center"
];

const SourceSelect = document.getElementbyID("source")
const DestinationSelect = document.getElementbyID("destination")
 
metroStations.forEach(station => {
    SourceSelect.innerHTML += `
        <option value = "$(station)">
           ${station}
        </option>`;
    
})  
    DestinationSelect.innerHTML += `
        <option value = "$(station)">
           ${station}
        </option>`;

function findroute(){
    let Source = SourceSelect.value;
    let Destination = DestinationSelect.value;

    if(Source===""|| Destination===""){
        alert("please select both station");
}
 if(Source===Destination){
        alert("please source and destination can't be same");
}
   let sourceindex = metroStations.indexOf(Source);
   let destinationindex = metroStations.indexOf(Destination);
}

let route = [];
if(sourceindex < destination){
    for(let i = sourceindex;i<=destinationindex;i++){
        route.push(metroStations[i]);
    }

} 
else{
    for(let i = sourceindex;i>=destinationindex;i--){
        route.push(metroStations[i]);
    }
}

let totalStations = route.length-1

let fare ;
if(totalStations <=5){
    fare =  20;
}
else if (totalSations<=10){
    fare = 30;
}
else if (totalSations<=15){
    fare = 40;
}
else{
    fare = 50;
}

let travelTime = totalStations*2

displayResult(route,totalStations,fare,travelTime)

function displayResult(route,stations,fare,time){
    let html = `<div class = "result-box">
    <h1> journey information</h1>
    <div class = "info">
    <b>Estimation fare :</b>Rs${fare}
    </div>
    <div class = "info">
    <b>Travel Time:</b>${time}Mintues
    </div>
    <div class = "route">
    <h3> Route Details </h3>
    `;
    route.forEach((stations,index))=>{
        html+=
        `
        <div class = "stations">
        ${station}
        </div>
        `;
        if(index!==route.length-1){
            html +=
        `
        <div class = "➡️arrow">
        ⬇️
        </div>
    `; }
        };
        html+=

    `
    </div>
    </div>`;
    document.getElementById("output").innerHTML=html;
    }