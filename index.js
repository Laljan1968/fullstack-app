import express from 'express';
require('dotenv').config()


const app = express();

const port = (process.env.port)


app.get("/", (req, res, )=>{

    res.send("Home Page")

})
app.get("/twitter", (req, res, )=>{

    res.send(' <h1>T Home Page</h1> ')

})

app.listen(port)