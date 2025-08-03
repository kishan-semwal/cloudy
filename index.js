function getWeather()
{
    const city =document.getElementById("cityinput").value;
    const API_KEY="HBCABCJAS";
    console.log(city);
    const resultdiv= document.getElementById("resultdiv"); 

    if(!city){
        alert("Please enter a valid city")
    }
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`).then(res=>{
        if(!res.ok)//error hoga 404 yaa
        {
            throw new Error("city not found");
        }
        return res.json();

    }).then(data=>{
        console.log(data);
        resultdiv.innerHTML=`
        <h1>${data.name}</h1>
        <p>🌡️ Temp : ${data.main.temp}</p>
         <p>🌫️ Weather: ${data.weather[0].description}</p>
        <p>💧 Humidity : ${data.main.humidity-30}</p>
        <p>💨 Wind : ${data.wind.speed}</p>`;   
        
    }).catch(error => {
            console.error("Error:", error.message);
            resultdiv.innerHTML = `<p>${error.message}</p>`;
        });
}