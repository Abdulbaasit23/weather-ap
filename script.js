console.log("JS is loaded");

document.getElementById("showBtn").addEventListener("click", function() {
    let weather = document.getElementById("weather").value;
    let result = document.getElementById("result");

    if (weather === "sunny") {
        result.innerHTML = "It's sunny! 😎 Go outside!";
        document.body.style.backgroundColor = "yellow";
    } 
    else if (weather === "rainy") {
        result.innerHTML = "It's rainy ☔ Stay cozy!";
        document.body.style.backgroundColor = "lightblue";
    } 
    else if (weather === "snowy") {
        result.innerHTML = "It's snowy ❄️ Build a snowman!";
        document.body.style.backgroundColor = "white";
    } 
    else {
        result.innerHTML = "Please select a weather type.";
        document.body.style.backgroundColor = "lightgray";
    }
});