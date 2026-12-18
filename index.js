// import all packages
// dot env file doesn't need to be stored inside a variable to access , this will load the .env file contents into process.env by default
require('dotenv').config()

const express = require('express')
const routes = require('./routes/allRoutes')
const cors = require('cors')
require('./config/db')

// create server using express 
const server = express()

// enable cors in server
server.use(cors())
// parse json data into js
server.use(express.json())
// user routes in server
server.use(routes)

// handling static file/folder
server.use('/uploads',express.static('./uploads'))

// setup a port number to run server in internet,it is stored in env so we use proccess to get it
const PORT = process.env.PORT

//start a server to listen client request to that port / available server in internet
server.listen(PORT,()=>{
    console.log("PORT IS RUNNING..");  
})

// resolve API using express
server.get('/',(req,res)=>{
    res.status(200).send('<h1>Server Started! Waiting for the Client Request</h1>')
})

