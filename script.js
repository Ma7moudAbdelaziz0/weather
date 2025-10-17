const inputWeather = document.getElementById("weatherInput");
const btnChange = document.getElementById("changeBtn");
const pMessage = document.getElementById("message");

btnChange.onclick = () => {
    const weather = inputWeather.value.trim().toLowerCase();
    switch (weather) {
        case "sunny":
            pMessage.innerText = "It's a bright and sunny day!";
            document.body.style.backgroundImage = "url('https://images.pexels.com/photos/1198507/pexels-photo-1198507.jpeg?_gl=1*nccale*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NTk4OTgkajM4JGwwJGgw')";
            document.body.style.backgroundSize = "cover";
            inputWeather.value="";
            break;
        case "rainy":
            pMessage.innerText = "Don't forget your umbrella!";
            document.body.style.backgroundImage = "url('https://images.pexels.com/photos/1250672/pexels-photo-1250672.jpeg?_gl=1*la1e0p*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAyMjAkajM3JGwwJGgw')";
            document.body.style.backgroundSize = "cover";
            inputWeather.value="";
            break;
        case "cloudy":
            pMessage.innerText = "A calm and cloudy day";
            document.body.style.backgroundImage = "url('https://images.pexels.com/photos/7919/pexels-photo.jpg?_gl=1*uh7pk5*_ga*NTIyNDIyMzI2LjE3NTEwNzAxOTE.*_ga_8JE65Q40S6*czE3NjA0NTk4NzYkbzUkZzEkdDE3NjA0NjAzMDMkajE1JGwwJGgw')";
            document.body.style.backgroundSize = "cover";
            inputWeather.value="";
            break;
        default:
            pMessage.innerText = "Please enter sunny, rainy, or cloudy!";
            inputWeather.value="";
            document.body.style.backgroundImage = null;
    }

}
