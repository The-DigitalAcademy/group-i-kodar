require('dotenv').config()
// Get dependencies
const express = require('express');
const cors = require('cors')
const cookieParser = require('cookie-parser')

//CREATE EXPRESS
const app = express();

// CORS MIDDLEWARE MIDDLEWARE
app.use( cors({origin: true, credentials: true}) )

// SERVE JSON REQUESTS
app.use( express.json() )

// SERVE POST FORM REQUESTS
app.use( express.urlencoded({ extended: false }) )
<<<<<<< HEAD
=======

// COOKIE PARSER MIDDLEWARE
app.use( cookieParser() )

>>>>>>> d3d690ab70384275b09d87c4017f518783ae13db

// COOKIE PARSER MIDDLEWARE
app.use( cookieParser() )


// app.get('/', function(req, res) {
//     res.send('Hello, world!');
// })

// Get port from environment and store in Express.
const port = process.env.PORT || 4318;

// ROUTES
app.use('/auth', require('./routes/auth.route'))


// Listen on provided port, on all network interfaces.
app.listen(port, () => console.log(`API running on localhost:${port}`));