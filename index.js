require('dotenv').config()
const express = require('express')
const app = express()

const PORT = process.env.PORT || 4000

app.get("/", (req, res) => {
    res.send("Home Page")
})

app.get("/twitter", (req, res) => {
    res.send("<h1>T Home Page</h1>")
})

app.listen(PORT, () => {
    console.log(`You are listening at Port ${PORT}`)
})
