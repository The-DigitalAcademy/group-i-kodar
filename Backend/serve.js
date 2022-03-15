// Get dependencies
const express = require('express');
const bodyParser = require('body-parser');
const app = express();


app.get('/', function(req, res) {
    res.send('Hello, world!');
})

// Get port from environment and store in Express.
const port = process.env.PORT || '4318';


// Listen on provided port, on all network interfaces.
app.listen(port, () => console.log(`API running on localhost:${port}`));