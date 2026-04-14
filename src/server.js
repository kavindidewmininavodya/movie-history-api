import express from 'express'; //import express module to create server

import movieRoutes from './routes/movieRoutes.js'; //import movie routes
import authRoutes from './routes/authRoutes.js'; //import auth routes

import {config} from "dotenv"; //import config function from dotenv to load environment variables

import { connectDB, disconnectDB } from './config/db.js';


config(); //load environment variables from .env file
connectDB(); //connect to database

const app = express(); //create an instance of express application

// app.get('/hello', (req, res) => {
//     res.json({message: 'Hello World!'}); //send a JSON response with a message
// });    //what appear after base url

//API ROUTES

app.use("/movies", movieRoutes); //use movie routes for any requests starting with /movies
app.use("/auth", authRoutes); //use auth routes for any requests starting with /auth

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

// Handle unhandled promise rejections (e.g., database connection errors)
//catch un handle promise rejections and log the error, then close the server and disconnect from the database before exiting the process
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Rejection:", err);
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  });
});


// Handle uncaught exceptions
//catch unhandled exceptions and log the error, then disconnect from the database before exiting the process
process.on("uncaughtException", async (err) => {
  console.error("Uncaught Exception:", err);
  await disconnectDB();
  process.exit(1);
});

// Graceful shutdown
//catch SIGTERM signal (e.g., when the server is stopped) and log a message, then close the server and disconnect from the database before exiting the process
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
});