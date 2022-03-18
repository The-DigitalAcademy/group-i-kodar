const express = require('express');
var cors = require('cors')
// App
const app = express();

app.use( cors({origin: true, credentials: true}) ) 
// Constants
const PORT = process.env.PORT || '4318';
const HOST = '0.0.0.0';


app.get('/', (req, res) => {
  return res.json({message: "hello world"})
});

app.listen(PORT, HOST);
console.log(`Running on http://${HOST}:${PORT}`);