let weather = "40°C";

if (weather > "30°C"){
    console.log("Hot")
}

else if (weather >= "20°C" && weather <= "30°C"){
    console.log("Warm");
}

else if (weather >= "10°C" && weather <= "19°C"){
    console.log("Cool");
}
else {
    console.log("Cold");
}