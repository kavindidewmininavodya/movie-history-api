import express from 'express'; //import express module to create server

import movieRoutes from './routes/movieRoutes.js'; //import movie routes

const app = express(); //create an instance of express application

// app.get('/hello', (req, res) => {
//     res.json({message: 'Hello World!'}); //send a JSON response with a message
// });    //what appear after base url

//API ROUTES

app.use("/movies", movieRoutes); //use movie routes for any requests starting with /movies

const PORT = 5055; //define port number to listen to

app.listen(PORT, () =>{
    console.log(`server running on PORT ${PORT}`); //log message to indicate server is running  
});

//HTTP Methods GET, POST, PUT, DELETE
//http://localhost:5001/  <- base url



//AUTH - signIn, signUp
//Movies - Getting all movies
//User - Profile
//Watchlist

