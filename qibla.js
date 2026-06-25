const kaabaLat = 21.4225;
const kaabaLon = 39.8262;

function getQiblaDirection(lat, lon){

const dLon = (kaabaLon - lon) * Math.PI / 180;

const lat1 = lat * Math.PI / 180;
const lat2 = kaabaLat * Math.PI / 180;

const y = Math.sin(dLon);

const x =
Math.cos(lat1) * Math.tan(lat2) -
Math.sin(lat1) * Math.cos(dLon);

let bearing =
Math.atan2(y, x) * 180 / Math.PI;

bearing = (bearing + 360) % 360;

return bearing;
}

navigator.geolocation.getCurrentPosition(

(position)=>{

const lat = position.coords.latitude;
const lon = position.coords.longitude;

const qiblaAngle =
getQiblaDirection(lat, lon);

document.getElementById("direction").innerHTML =
"Qibla Angle: " + Math.round(qiblaAngle) + "°";

document.getElementById("compass").style.transform =
`rotate(${qiblaAngle}deg)`;

},

()=>{

document.getElementById("direction").innerHTML =
"Please Allow Location Access";

}

);