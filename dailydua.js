const duas = [
{
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    english: "My Lord, increase me in knowledge."
},
{
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً",
    english: "Our Lord, grant us good in this world and the Hereafter."
},
{
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    english: "Allah is sufficient for us and the best disposer of affairs."
}
];

const today = new Date().getDate();

const dua = duas[today % duas.length];

document.getElementById("dailyDuaArabic").innerHTML = dua.arabic;

document.getElementById("dailyDuaEnglish").innerHTML = dua.english;