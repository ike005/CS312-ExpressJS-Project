import express from 'express';
import {fetchedData, hello} from "./routes.js"
const server = express();
const port = 8080;

server.get('/hello', hello);

server.get('/api/names', fetchedData);

server.listen(port, function(){
    console.log("Listening on " + port );
});