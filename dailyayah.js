const ayahs = [

"Indeed, Allah is with the patient. (2:153)",

"So remember Me; I will remember you. (2:152)",

"And Allah is the best of planners. (3:54)",

"Indeed, with hardship comes ease. (94:6)",

"And He found you lost and guided you. (93:7)",

"Call upon Me; I will respond to you. (40:60)",

"Allah does not burden a soul beyond what it can bear. (2:286)"

];

const day = new Date().getDate();

document.getElementById("dailyAyah").innerHTML =
ayahs[day % ayahs.length];