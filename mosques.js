function getLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(showPosition, showError);

}else{

document.getElementById("location").innerHTML =
"Geolocation is not supported.";

}

}

function showPosition(position){

const lat = position.coords.latitude;
const lon = position.coords.longitude;

document.getElementById("location").innerHTML =
"Latitude: " + lat.toFixed(5) +
"<br>Longitude: " + lon.toFixed(5);

document.getElementById("mosqueList").innerHTML = `
<div class="surah">
🕌 Mosque Search Coming Soon
<br><br>
Latitude: ${lat.toFixed(5)}
<br>
Longitude: ${lon.toFixed(5)}
</div>
`;

}

function showError(error){

document.getElementById("location").innerHTML =
"Location permission denied.";

}

getLocation();