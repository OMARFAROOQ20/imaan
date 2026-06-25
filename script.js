function loginUser(){

    let name =
    document.getElementById("name").value;

    if(name==""){

        alert("Please Enter Your Name");
        return;
    }

    localStorage.setItem(
        "userName",
        name
    );

    window.location.href =
    "dashboard.html";
}
const userName = localStorage.getItem("userName");

if(userName){
    document.getElementById("welcome").innerHTML =
    "Assalamu Alaikum " + userName;
}