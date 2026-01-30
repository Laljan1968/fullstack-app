import express from 'express';
import { configDotenv } from 'dotenv';


const app = express();
const PORT =4000;

app.get("/", (req, res, )=>{

    res.send("Home Page")

})
app.get("/twitter", (req, res, )=>{

    res.send(' <h1>T Home Page</h1> ')

})

app.listen(process.env.PORT, ()=>{

    console.log(`You are listning at Port ${PORT}`);
    
})