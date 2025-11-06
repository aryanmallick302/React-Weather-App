import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App(){
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");

  const handleSubmit = async () => {
    const data = {city, weather, temp};

    const response = await fetch("http://localhost:8080/addweather", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })

    let result = await response.json();
    console.log(result);
    alert(result.message);
  }
  
  return <>
    <div>
      <input type="text" placeholder='enter city' onChange={(e)=> setCity(e.target.value)} />
      <input type="text" placeholder='enter weather' onChange={(e)=> setWeather(e.target.value)} />
      <input type="text" placeholder='enter temperature' onChange={(e)=> setTemp(e.target.value)} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  </>
}


// function App() {
//   const [location, setLocation] = useState("New York");
//   const [weather, setWeather] = useState([]);

//   useEffect(() => {
//     getWeather();
//   }, [])

//   async function getWeather(){
//     const url = "http://localhost:8080/weather"
//     let response = await fetch(url);
//     let data = await response.json();
//     setWeather(data);
//   }
//   console.log(weather);
//   return <>
//     <h1>Fetch API</h1>
//     {
//       weather && weather.map((w) => (
//         <div key={w.id}>
//           <h1>City : {w.city}</h1>
//           <h1>Temperature : {w.temp}</h1>
//           <h1>Weather : {w.weather}</h1>
//         </div>
//       ))
//     }
//   </>
// }

export default App
