// Ask Notification Permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}

const fajrAudio = new Audio("audio/fajar.mp3");
const normalAudio = new Audio("audio/normal.mp3");

let lastPlayed = "";

async function checkPrayerTime() {

    const city = "Nellore";
    const country = "India";

    const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=2`
    );

    const data = await response.json();

    const t = data.data.timings;

    const now = new Date();

    const current =
        String(now.getHours()).padStart(2, "0") +
        ":" +
        String(now.getMinutes()).padStart(2, "0");

    if (current === t.Fajr && lastPlayed !== "Fajr") {

        lastPlayed = "Fajr";

        new Notification("🕌 Fajr Adhan");

        fajrAudio.play();

    }

    if (current === t.Dhuhr && lastPlayed !== "Dhuhr") {

        lastPlayed = "Dhuhr";

        new Notification("🕌 Dhuhr Prayer Time");

        normalAudio.play();

    }

    if (current === t.Asr && lastPlayed !== "Asr") {

        lastPlayed = "Asr";

        new Notification("🕌 Asr Prayer Time");

        normalAudio.play();

    }

    if (current === t.Maghrib && lastPlayed !== "Maghrib") {

        lastPlayed = "Maghrib";

        new Notification("🕌 Maghrib Prayer Time");

        normalAudio.play();

    }

    if (current === t.Isha && lastPlayed !== "Isha") {

        lastPlayed = "Isha";

        new Notification("🕌 Isha Prayer Time");

        normalAudio.play();

    }

}

// Check every 10 seconds
setInterval(checkPrayerTime, 10000);


// Test buttons
function playFajr(){

    fajrAudio.play();

}

function playNormal(){

    normalAudio.play();

}