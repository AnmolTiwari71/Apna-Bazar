const express = require("express")
const cors = require("cors")
const path = require("path")

require("dotenv").config()

const Router = require("./routes/index")
require("./db-connect")

const app = express()
app.use(cors())

app.use(express.static("./public"))//set this path use upload files like images etc
app.use("/public", express.static("./public"))//set this path to serve uploaded files
app.use(express.static(path.join(__dirname, 'build')))

app.use(express.json())

app.use("/api", Router)
app.use((req, res) => {
    express.static(path.join(__dirname, 'build'))
});

let port = process.env.PORT || 8000
app.listen(port, () => console.log(`Server is Running at http://localhost:${port}`))
