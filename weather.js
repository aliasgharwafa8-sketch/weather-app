const apikey = "YOUR_API_KEY_HERE";
const apiurl = "http://api.weatherapi.com/v1/current.json?key="; 

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIicon = document.querySelector(".weather-icon");

async function Checkweather(city = "islamabad"){
    const response = await fetch(apiurl + apikey + "&q=" + city + ", pakistan");

    if(response.status == 404){
      document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
      document.querySelector(".city").innerHTML = "Invalid city";
      
    } else {
       let data = await response.json();

       let returnedcity = data.location.name.toLocaleLowerCase();
         let enteredcity = city.toLocaleLowerCase();

         if(returnedcity !== enteredcity && enteredcity !== "jamshoro"){
          document.querySelector(".error").style.display = "block";
      document.querySelector(".weather").style.display = "none";
         } else {
          document.querySelector(".error").style.display = "none";
      document.querySelector(".weather").style.display = "block";
       
    if (city.toLocaleLowerCase() === "jamshoro"){
      document.querySelector(".city").innerHTML = "jamshoro";
    } else {
      document.querySelector(".city").innerHTML = data.location.name;
    }

    document.querySelector(".temp").innerHTML = data.current.temp_c + "°C";
    document.querySelector(".humidity").innerHTML = data.current.humidity + "%";
    document.querySelector(".wind").innerHTML = data.current.wind_kph + "km/h";

    if(data.current.condition.text  === "Partly cloudy"){ 
       weatherIicon.src = "Assets/images.png";

    }
    else if(data.current.condition.text  === "Clear"){
      weatherIicon.src = "Assets/images(1).jpg";
    }
    else if(data.current.condition.text  === "Rain"){
      weatherIicon.src = "Assets/rain.png";
    }
    else if(data.current.condition.text  ==="Drizzle"){
       weatherIicon.src = "Assets/images(2).jpg";
    }
    else if (data.current.condition.text  ==="Mist"){
       weatherIicon.src = "Assets/images(3).png";
    }
  }


    }
  }
  searchbtn.addEventListener("click", ()=>{
    
Checkweather(searchbox.value);
  });


    
