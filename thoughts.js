const thoughts = [

{
quote:"Indeed, Allah is with those who are patient.",
ref:"Qur'an 2:153"
},

{
quote:"The best among you are those who learn the Qur'an and teach it.",
ref:"Sahih al-Bukhari"
},

{
quote:"Verily, with hardship comes ease.",
ref:"Qur'an 94:6"
},

{
quote:"Allah does not burden a soul beyond what it can bear.",
ref:"Qur'an 2:286"
},

{
quote:"Remember Me, and I will remember you.",
ref:"Qur'an 2:152"
},

{
quote:"The strongest person is the one who controls his anger.",
ref:"Sahih al-Bukhari"
},

{
quote:"Speak good or remain silent.",
ref:"Sahih Muslim"
},

{
quote:"The most beloved deeds to Allah are those done consistently, even if they are small.",
ref:"Sahih al-Bukhari"
},

{
quote:"Whoever puts their trust in Allah, He is sufficient for them.",
ref:"Qur'an 65:3"
},

{
quote:"The world is temporary, but Paradise is forever.",
ref:"Islamic Reminder"
},

{
quote:"Do not lose hope in the mercy of Allah.",
ref:"Qur'an 39:53"
},

{
quote:"Prayer is the key to success.",
ref:"Qur'an 23:1-2"
},

{
quote:"The best charity is giving water.",
ref:"Ahmad"
},

{
quote:"Seek knowledge from the cradle to the grave.",
ref:"Islamic Wisdom"
},

{
quote:"Whoever is grateful, Allah increases him.",
ref:"Qur'an 14:7"
},

{
quote:"Every soul shall taste death.",
ref:"Qur'an 3:185"
},

{
quote:"Paradise lies beneath the feet of mothers.",
ref:"An-Nasa'i"
},

{
quote:"The closest a servant is to Allah is while in Sujood.",
ref:"Sahih Muslim"
},

{
quote:"Allah loves those who repent.",
ref:"Qur'an 2:222"
},

{
quote:"The best provision is Taqwa.",
ref:"Qur'an 2:197"
}

];

const day = new Date().getDate();

const item = thoughts[day % thoughts.length];

document.getElementById("thoughtBox").innerHTML = item.quote;

document.getElementById("reference").innerHTML = item.ref;