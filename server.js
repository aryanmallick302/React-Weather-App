const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(express());
app.use(cors());
app.use(express.json());

//MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root@123",
    database: "weather"
})

db.connect((err) => {
    if(err) throw err;
    console.log("Database Connected Successfully");
})


//Updating data on the server
app.post("/addweather", (req, res) => {
    const {city, temp, weather} = req.body;

    const query = "INSERT INTO weather_info (city, temp, weather) VALUES (?, ?, ?)";

    db.query(query, [city, temp, weather], (err, result) => {     //query function takes 3 argument 1.String 2.Values and 3.CallBack function
        if(err){
            console.log(err)
            return res.json({message: "Error saving data"});
        }
        res.json({message: "Weather data saved successfully"});
    })
})

//Fetching saved data from the server
app.get("/weather", (req, res) => {
    db.query("SELECT* FROM weather_info", (err, result) => {
        if(err) throw err;
        res.json(result);
    })
})

app.listen(8080, () => {
    console.log("Listening on port 8080")
})










// app.get("/weather" , (req, res) => {
//     res.json([
//         {
//             "id" : 1,
//             "city" : "Delhi",
//             "temp" : "28.6",
//             "weather" : "clear sky"
//         },
//         {
//             "id" : 2,
//             "city" : "Mumbai",
//             "temp" : "34",
//             "weather" : "cloudy weather"
//         },
//         {
//             "id" : 3,
//             "city" : "Muzaffarpur",
//             "temp" : "32",
//             "weather" : "Monsoon"
//         }
//     ])
// })
